jest.mock('../../src/models/User',()=>({findOne:jest.fn(),create:jest.fn()}));
jest.mock('bcryptjs',()=>({hash:jest.fn().mockResolvedValue('hashed-password'),compare:jest.fn().mockResolvedValue(true)}));
const User=require('../../src/models/User'); const service=require('../../src/services/authService');
describe('authService.register',()=>{
 beforeEach(()=>jest.clearAllMocks());
 test('rejects missing required fields',async()=>{await expect(service.register({name:'A'})).rejects.toThrow('Name, email and password are required');});
 test('rejects passwords shorter than eight characters',async()=>{await expect(service.register({name:'A',email:'a@b.com',password:'short'})).rejects.toThrow('at least 8 characters');});
 test('rejects an already registered email',async()=>{User.findOne.mockResolvedValue({_id:'1'}); await expect(service.register({name:'A',email:'a@b.com',password:'password123'})).rejects.toThrow('already registered');});
});
