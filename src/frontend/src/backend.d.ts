import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactForm {
    name: string;
    email: string;
    address: string;
}
export interface backendInterface {
    getAllContactForms(): Promise<Array<ContactForm>>;
    getContactForm(email: string): Promise<ContactForm>;
    submitContactForm(name: string, email: string, address: string): Promise<void>;
}
