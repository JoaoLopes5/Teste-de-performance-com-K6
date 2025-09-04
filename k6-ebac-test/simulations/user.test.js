import { group} from 'k6';
import Login from '../request/login.request.js';
import data from  '../data/usuarios.json';
import User from '../request/user.request.js';
import Product from '../request/product.request.js';
import Customer from '../request/customer.request.js'
export const options = {
  vus: 10,
  duration: '10s',
};
export default function () {

  let login = new Login()
  let user = new User()
  let product = new Product()
  let customer = new Customer()

  group('login get token', ()=>{
    login.access(data.usuarioOk.user, data.usuarioOk.pass)
  })

  group('list users', ()=>{
    user.list(login.getToken())

  })
  group('create product', ()=>{
    product.create(login.getToken())
  })
  group('test customer', ()=>{
    customer.register(login.getToken())
  })
}