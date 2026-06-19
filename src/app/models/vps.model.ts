export interface VPSGetAllRes {
    ID: number;
    Name: string;
    CPU :string;
    RAM :string;
    Storage :string;
    PricePerMonth: number;
    Category: number;
    Status: number;
    Supplier: {
        Email: string;
        Name: string;
        Logo: string;
        Phone: string;
        Location: string;
    };
    Evaluation: {
        Rate: number;
        TotalReview: number;
    };
}
export interface VPSCreateReq {
    ID: number;
    Name: string;
    CPU :string;
    RAM :string;
    Storage :string;
    PricePerMonth: number;
    Status: number;
    Email: string;
    Category: number;
}
export interface VPSUpdateReq {
    ID: number;
    Name: string;
    CPU :string;
    RAM :string;
    Storage :string;
    PricePerMonth: number;
    Status: number;
}
export interface VPSDeleteReq { ID: number }