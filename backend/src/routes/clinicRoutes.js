import { Router } from 'express';

export const clinicRouter = Router();

clinicRouter.get('/details', (req, res) => {
  res.json({
    success: true,
    data: {
      name: 'Dr. Vatsal Khetan | Khetan Multi Speciality Hospital',
      doctor: {
        name: 'Dr. Vatsal Khetan',
        qualifications: 'MBBS, MS (Ortho), MRCS (Edinburgh), FRCS (Edinburgh), M.Ch. (Edge Hill UK)',
        specialty: 'Senior Orthopedic & Robotic Joint Replacement Surgeon',
        experienceYears: 12,
      },
      contacts: {
        phone: '+91 96623 65917',
        emergencyPhone: '+91 96623 65917',
        whatsapp: '919662365917',
        email: 'drvatsalkhetan@gmail.com',
      },
      timings: {
        morning: '9:00 AM – 1:00 PM',
        evening: '2:00 PM – 8:00 PM',
        sunday: 'Emergency Trauma & Fracture Care Only',
      },
      location: {
        clinic: 'Khetan Multi Speciality And Medical Research Centre',
        address: 'Vikas Nagar, Bargadawa, Gorakhpur, Uttar Pradesh 273015',
        city: 'Gorakhpur',
        state: 'Uttar Pradesh',
        pincode: '273015',
      },
    },
  });
});
