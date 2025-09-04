import http from "k6/http";
import { check } from "k6";
import Utils from "../utils/utils.js";

export default class Product {
    register(token){
        let payload = JSON.stringify({
  "address": {
    "id": "cmf5xwho3054qusakwtuv0nay"
  },
  "email": "cliente@cliente.com",
  "firstName": "Cliente",
  "lastName": "Da Silva",
  "phone": "4002-8922"
})
        let response = http.post(`${Utils.getBaseUrl()}/customers`, payload, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        })
        check(response,{'cliente cadastrado deve retornar 201': r => r && r.status === 201})
    }
}
