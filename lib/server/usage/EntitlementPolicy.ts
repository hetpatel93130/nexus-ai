export const FREE_MESSAGES=30;
export const FREE_IMAGES=3;
export const PRO_PRICE_INR=300;
// Conservative starter paid limits: no "unlimited" promise at a fixed price.
export const PRO_MESSAGES=500;
export const PRO_IMAGES=10;
export interface Allowance {
    plan:"free"|"pro";
    messagesLeft:number;
    imagesLeft:number;
    messageLimit:number;
    imageLimit:number;
    authenticated:boolean;
    networkVerified:boolean;
    imagesEnabled:boolean;
    billingEnabled:boolean;
    billingManagementEnabled:boolean;
    periodEnd?:string;
    cancelAtEnd?:boolean;
}
