// Prices are editable samples in PKR.
export const services = [
  { id: 'hair', title: 'Hair Styling', image: 'hair', text: 'Cuts, colour and styling that suit you.',
    items: [['Cut and blow dry', 2500], ['Party hair styling', 3500], ['Hair colour', 6000]] },
  { id: 'makeup', title: 'Makeup', image: 'makeup', text: 'Soft day looks to evening glamour.',
    items: [['Day makeup', 4000], ['Party makeup', 7000], ['Engagement look', 15000]] },
  { id: 'skin', title: 'Skin Care', image: 'skin', text: 'Facials chosen for your skin.',
    items: [['Cleansing facial', 2500], ['Hydrating facial', 4500], ['Skin polish', 3000]] },
  { id: 'bridal', title: 'Bridal Makeup', image: 'bridalCard', text: 'Complete looks for every wedding day.',
    items: [['Mehndi look', 18000], ['Barat look', 40000], ['Walima look', 32000]] },
  { id: 'nails', title: 'Nail Art', image: 'nails', text: 'Neat manicures and detailed designs.',
    items: [['Manicure', 1500], ['Gel polish', 2500], ['Custom nail art', 3500]] },
]

export const pkr = (n) => `PKR ${n.toLocaleString('en-PK')}`
