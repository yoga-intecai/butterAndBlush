export const bakery = {
  name: 'Butter & Blush',
  shortName: 'B&B',
  tagline: 'A little home bakery',
  phoneDisplay: '+91 98765 43210',
  whatsappNumber: '919876543210',
  email: 'hello@butterandblush.in',
  instagramUrl: 'https://www.instagram.com/butterandblush/',
  instagramHandle: '@butterandblush',
  location: 'Koregaon Park, Pune · Pickup & local delivery',
  hours: 'Takes orders daily · 9 am – 8 pm',
  leadTime: 'Please place custom cake orders at least 2 days in advance.',
}

export const photo = (id, width = 900, height = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&h=${height}&q=80`

export const buildWhatsAppUrl = (message) =>
  `https://wa.me/${bakery.whatsappNumber}?text=${encodeURIComponent(message)}`

export const productOrderMessage = (product) =>
  `Hi ${bakery.name}! I would love to order the ${product.name} (${formatPrice(product.price)}). Could you please share the availability and delivery details?`

export const formatPrice = (amount) => `₹${amount.toLocaleString('en-IN')}`

export const enquiryMessage = (values) =>
  `Hi ${bakery.name}! I have a baking enquiry.\n\nName: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\n\nMessage: ${values.message}`
