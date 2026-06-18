export interface ChangePassReq { 
    Email: string;
    Pass: string;
    PassNew: string;
}
export interface ForgotPassReq { 
    Email: string,
    Phone: string
}
export interface ForgotPassRes { 
    NewPass: string,
}

export interface SupplierGetAllRes {
    Email: string;
    Name: string;
    Logo: string;
    Phone: string;
    Location : string;
    Status: number;
}

export interface SupplierCreateReq {
    Email: string;
    Logo: string;
    Phone: string;
    Name: string;
    Location : string;
    Status: number;
}

export interface SupplierUpdateReq {
    Email: string;
    Logo: string;
    Phone: string;
    Name: string;
    Location : string;
    Status: number;
}

export interface SupplierUpdateReq {
    Email: string;
    Name: string;
    Phone: string;
    Logo: string;
    Location : string;
    Status: number;
}
