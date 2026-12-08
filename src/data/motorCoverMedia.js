const cover = (publicId, version) =>
  `https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1400,h_1050,q_auto:best,f_jpg/v${version}/${publicId}.png`

export const motorCoverMedia = {
  privateCar: cover('MOTOR_INSURANCE_PRIVATE_CAR_vtn3te', '1796709678'),
  motorcycle: cover('MOTOR_INSURANCE_MOTOR_CYCLE_za1gda', '1796709678'),
  psv: cover('MOTOR_INSURANCE_PSV_jddp15', '1796709677'),
  commercial: cover('MOTOR_INSURANCE_COMMERCIAL_VEHICLES_wwhxk3', '1796709677'),
}
