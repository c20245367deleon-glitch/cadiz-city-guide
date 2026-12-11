import { Resend } from 'resend';

export const prerender = false;

const topics: Record<string, string> = {
	'trip-planning': 'Trip planning',
	'local-event': 'Local events',
	feedback: 'Visitor feedback',
	other: 'Something else',
};

function respond(
	request: Request,
	status: number,
	message: string,
	redirectPath: '/thanks' | '/error',
) {
	if (request.headers.get('accept')?.includes('application/json')) {
		return new Response(JSON.stringify({ message }), {
			status,
			headers: { 'Content-Type': 'application/json; charset=utf-8' },
		});
	}

	return Response.redirect(new URL(redirectPath, request.url), 303);
}

export async function POST({ request }: { request: Request }) {
	const contentLength = Number(request.headers.get('content-length'));
	if (Number.isFinite(contentLength) && contentLength > 12_000) {
		return respond(request, 413, 'Your message is too large. Please shorten it and try again.', '/error');
	}

	let formData: FormData;
	try {
		formData = await request.formData();
	} catch {
		return respond(request, 400, 'Please check the form and try again.', '/error');
	}

	const nameValue = formData.get('name');
	const emailValue = formData.get('email');
	const topicValue = formData.get('topic');
	const messageValue = formData.get('message');
	const honeypot = formData.get('website');

	if (
		(typeof honeypot === 'string' && honeypot.trim().length > 0) ||
		(typeof honeypot !== 'string' && honeypot !== null)
	) {
		return respond(request, 400, 'Please check the form and try again.', '/error');
	}

	const name = typeof nameValue === 'string' ? nameValue.trim() : '';
	const email = typeof emailValue === 'string' ? emailValue.trim() : '';
	const topic = typeof topicValue === 'string' ? topicValue : '';
	const message = typeof messageValue === 'string' ? messageValue.trim() : '';
	const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	const validTopic = Object.prototype.hasOwnProperty.call(topics, topic);

	if (
		name.length < 1 ||
		name.length > 100 ||
		email.length > 254 ||
		!emailPattern.test(email) ||
		!validTopic ||
		message.length < 5 ||
		message.length > 5000
	) {
		return respond(request, 400, 'Please check your name, email, topic, and message, then try again.', '/error');
	}

	const apiKey = process.env.RESEND_API_KEY;
	const from = process.env.CONTACT_FROM_EMAIL;
	const to = process.env.CONTACT_TO_EMAIL;

	if (!apiKey || !from || !to) {
		console.error('Contact email delivery is not configured. Set RESEND_API_KEY, CONTACT_FROM_EMAIL, and CONTACT_TO_EMAIL.');
		return respond(request, 503, 'Email delivery is not configured yet. Please try again later.', '/error');
	}

	const resend = new Resend(apiKey);
	try {
		const { error } = await resend.emails.send({
			from,
			to: [to],
			replyTo: email,
			subject: `Cadiz City Guide inquiry: ${topics[topic]}`,
			text: `Name: ${name}\nEmail: ${email}\nTopic: ${topics[topic]}\n\n${message}`,
		});

		if (error) {
			console.error('Contact email delivery failed:', error.message);
			return respond(request, 502, 'We could not send your inquiry. Please try again later.', '/error');
		}
	} catch (error) {
		console.error(
			'Contact email delivery failed:',
			error instanceof Error ? error.message : 'Unknown email provider error',
		);
		return respond(request, 502, 'We could not send your inquiry. Please try again later.', '/error');
	}

	return respond(request, 200, 'Your inquiry has been sent.', '/thanks');
}
