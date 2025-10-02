const mongoose = require('mongoose');
const Doctor = require('../models/doctor');
const Patient = require('../models/patient');

async function sample() {
  await mongoose.connect("mongodb://127.0.0.1:27017/appointment-system");
  console.log('Connected for seeding');

  await Doctor.deleteMany({});
  await Patient.deleteMany({});

  const doctor1 = await Doctor.create({ name: "pavan", specialty: "Cardiology", phone: 9999999999,email:"pavan@gmail.com" });
  const doctor2 = await Doctor.create({ name: "satya", specialty: "Dermatology", phone: 8888888888, email:"satya@gmai.com" });

  const patient1 = await Patient.create({ name: "Ravi", age: 30, gender: "male", phone:666666666666, email:"ravi@gmail.com" });
  const patient2 = await Patient.create({ name: "Sita", age: 25, gender: "female", phone:666666666666, email:"Sita@gmail.com" });

  console.log('doctors created:', doctor1, doctor2);
  console.log('patients created:', patient1, patient2);

  await mongoose.disconnect();
}

sample().catch(e => {
  console.error(e);
  process.exit(1);
});
