const otpMap = new Map();

// generate 6 digit OTP
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function saveOTP(phone, otp) {
  otpMap.set(phone, {
    otp,
    expiresAt: Date.now() + 5 * 60 * 1000, // 5 min
  });
}

function verifyOTP(phone, userOtp) {
  const record = otpMap.get(phone);
  if (!record) return false;

  if (Date.now() > record.expiresAt) {
    otpMap.delete(phone);
    return false;
  }

  if (record.otp === userOtp) {
    otpMap.delete(phone);
    return true;
  }

  return false;
}

module.exports = { generateOTP, saveOTP, verifyOTP };
