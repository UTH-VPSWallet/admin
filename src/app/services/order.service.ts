import { Injectable } from "@angular/core";
import { lastValueFrom } from "rxjs";
import { API_ENDPOINTS } from "../constants/api-endpoints";
import { VPSCreateReq, } from "../models/vps.model";
import { ApiService } from "./api.service";
import { Res, ResData } from "../models/res.model";
import { GetOrderAllRes } from "../models/order.model";

@Injectable({ providedIn: 'root' })
export class OrderService extends ApiService {

    async GetAll(): Promise<ResData<GetOrderAllRes[]>> {
        const url = API_ENDPOINTS.ORDER.CONTROLLER + API_ENDPOINTS.ORDER.GET_ALL;
        return await lastValueFrom(this.get<ResData<GetOrderAllRes[]>>(url));
    }
    async Add(req: VPSCreateReq): Promise<Res> {
        const url = API_ENDPOINTS.ORDER.CONTROLLER + API_ENDPOINTS.ORDER.ADD;
        return await lastValueFrom(this.post<Res>(url, req));
    }
}
