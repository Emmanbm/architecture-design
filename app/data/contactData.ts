import uuid from "react-uuid";

export interface Contact {
  id: string;
  //   name: string;
  label: string;
  value: string;
  //   type: string;
}

export const contacts: Contact[] = [
  { id: uuid(), label: "Email", value: "architecte@netc.fr" },
  { id: uuid(), label: "Email", value: "contact@architecture-design.archi" },
  { id: uuid(), label: "City", value: "Nice, France" },
  { id: uuid(), label: "Phone", value: "+33 6 12 59 06 25" },
];
