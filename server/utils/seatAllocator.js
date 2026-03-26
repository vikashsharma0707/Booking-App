// server/utils/seatAllocator.js
const allocateSeats = (count, travelClass) => {
  const seats = [];
  const prefix = travelClass === 'sleeper' ? 'S' : 'A';
  
  for (let i = 0; i < count; i++) {
    const seatNum = Math.floor(Math.random() * 60) + 1;
    seats.push(`${prefix}${seatNum}`);
  }
  return seats;
};

module.exports = allocateSeats;