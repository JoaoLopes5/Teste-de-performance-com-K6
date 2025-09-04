import http from "k6/http";
import { check } from "k6";
import Utils from "../utils/utils.js";

export default class Product {
    create(token){
        let payload = JSON.stringify({
  "description": "produto teste",
  "itemPrice": 2250,
  "name": "Celular"
})
        let response = http.post(`${Utils.getBaseUrl()}/products`, payload, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            }
        })
        check(response,{'produto criado deve retornar 201': r => r && r.status === 201})
    }
}
