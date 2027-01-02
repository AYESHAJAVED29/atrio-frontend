// Draft legal text for the student project. The team must review it
// before any real launch. Keep the version in step with TERMS_VERSION.
const DRAFT = 'Draft, version 1.0. Atrio is a university project; this text has not been reviewed by a lawyer.';

const INFO_PAGES = {
  terms: {
    title: 'Terms of Service',
    note: DRAFT,
    sections: [
      ['Your account', 'You register with your name, email and password, or with Google. One email address can own one store. You are responsible for keeping your sign-in details private.'],
      ['Verification', 'You can explore Atrio before verifying your email, but you cannot publish a store or use AI features until it is verified.'],
      ['Your store and content', 'You are responsible for the products, prices and descriptions you publish, and for the orders you accept.'],
      ['Payments', 'This release supports Cash on Delivery only. Atrio does not take or hold customer payments.'],
      ['Acceptable use', 'Do not use Atrio for unlawful goods, to mislead shoppers, or to attack or overload the service.'],
      ['Changes and closure', 'The service may change or stop while it is a university project. You can ask for your account to be deleted.'],
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    note: DRAFT,
    sections: [
      ['What we collect', 'Your name, email, a one-way hash of your password, the time and version of the terms you accepted, and for each signed-in device its browser, IP address and times. After failed sign-ins we keep the email used and the IP address for up to a day. Google sign-in gives us your Google name and email.'],
      ['Why we use it', 'To create and secure your account, send verification, welcome and password-reset emails, and limit repeated failed sign-ins.'],
      ['Services we use', 'MongoDB Atlas stores the data, Brevo sends email and Google handles Google sign-in. To check a new password against known breaches, only the first five characters of its hash are sent to Have I Been Pwned.'],
      ['On your device', 'Your browser stores the sign-in tokens, your name and email, and your theme and language choices.'],
      ['Your choices', 'You can see and end your active sessions, reset your password, and ask for your data to be deleted.'],
    ],
  },
};

export default INFO_PAGES;
