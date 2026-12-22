// Contact details used across the whole site. Change them here only.
const street = '215 Pendleton Rd';
const city = 'Clemson';
const state = 'SC';
const zip = '29631';
const phone = '864-314-9913';
const email = 'maryhancock1958@gmail.com';

export const business = {
	name: "Mary's Alterations",
	phone,
	phoneHref: `tel:+1${phone.replaceAll('-', '')}`,
	email,
	emailHref: `mailto:${email}`,
	facebookHref: 'https://www.facebook.com/MarysAlterationsClemson/',
	// `schemaDays`, `opens` and `closes` (24-hour) are what search engines read.
	hours: [
		{
			days: 'Monday to Friday',
			time: '10 am – 5 pm',
			schemaDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
			opens: '10:00',
			closes: '17:00',
		},
		{
			days: 'Saturday',
			time: '12 – 5 pm',
			schemaDays: ['Saturday'],
			opens: '12:00',
			closes: '17:00',
		},
		{ days: 'Sunday', time: 'Closed' },
	],
	street,
	city,
	state,
	zip,
	directionsHref: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
		`${street}, ${city}, ${state} ${zip}`,
	)}`,
};
