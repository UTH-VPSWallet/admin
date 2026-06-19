import { Injectable } from "@angular/core";
import { lastValueFrom } from "rxjs";
import { API_ENDPOINTS } from "../constants/api-endpoints";
import { ApiService } from "./api.service";
import { Res, ResData } from "../models/res.model";
import { ChangePassReq, ForgotPassReq, ForgotPassRes, SupplierCreateReq, SupplierDeleteReq, SupplierGetAllRes, SupplierUpdateReq } from "../models/supplier.model";

@Injectable({ providedIn: 'root' })
export class SupplierService extends ApiService {

  async GetAll(): Promise<ResData<SupplierGetAllRes[]>> {
    const url = API_ENDPOINTS.SUPPLIER.CONTROLLER + API_ENDPOINTS.SUPPLIER.GET_ALL;
    return await lastValueFrom(this.get<ResData<SupplierGetAllRes[]>>(url));
  }
  async Create(req: SupplierCreateReq): Promise<Res> {
    const url = API_ENDPOINTS.SUPPLIER.CONTROLLER + API_ENDPOINTS.SUPPLIER.CREATE;
    return await lastValueFrom(this.post<Res>(url, req));
  }
  async Update(req: SupplierUpdateReq): Promise<Res> {
    const url = API_ENDPOINTS.SUPPLIER.CONTROLLER + API_ENDPOINTS.SUPPLIER.UPDATE;
    return await lastValueFrom(this.post<Res>(url, req));
  }
  async Remove(req: SupplierDeleteReq): Promise<Res> {
    const url = API_ENDPOINTS.SUPPLIER.CONTROLLER + API_ENDPOINTS.SUPPLIER.REMOVE;
    return await lastValueFrom(this.post<Res>(url, req));
  }
}
