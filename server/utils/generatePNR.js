// server/utils/generatePNR.js
const generatePNR = () => {
  const prefix = "8";
  const random = Math.floor(100000000 + Math.random() * 900000000);
  return prefix + random;
};

module.exports = generatePNR;