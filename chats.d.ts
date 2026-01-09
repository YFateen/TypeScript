export declare module "./chats.js" {
  export type chat = {
   time: string,
   message: string
  }
  export const chats : chat[]
  export function log(chats:chat[]):void
}
