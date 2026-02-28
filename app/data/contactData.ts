export interface Contact {
  id: string;
  //   name: string;
  label: string;
  value: string;
  //   type: string;
}

export const contacts: Contact[] = [
  { id: "1", label: "Email", value: "architecte@netc.fr" },
  { id: "2", label: "City", value: "Nice, France" },
  { id: "3", label: "Phone", value: "+33 6 12 59 06 25" },
];
