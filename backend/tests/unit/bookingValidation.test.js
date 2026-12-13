jest.mock('../../src/models/Event',()=>({findOneAndUpdate:jest.fn(),findById:jest.fn()}));
jest.mock('../../src/models/Booking',()=>({create:jest.fn()}));
jest.mock('mongoose',()=>({startSession:jest.fn()}));
const mongoose=require('mongoose'); const service=require('../../src/services/bookingService');
describe('booking service input validation',()=>{
 test.each([0,-1,1.5,'2',null])('rejects invalid ticket count %p',async tickets=>{await expect(service.book('event-id','user-id',tickets)).rejects.toThrow('whole number of at least 1'); expect(mongoose.startSession).not.toHaveBeenCalled();});
});
