import type { Metadata } from "next";
import { deleteMessage, setHandled } from "../actions";
import { DeleteButton } from "../DeleteButton";
import { db } from "../data";
import { PageTitle } from "../ui";

export const metadata: Metadata = { title: "Messages" };

const typeLabel: Record<string, string> = {
  house: "A new house",
  restoration: "Restoring a building",
  public: "A public building",
  stay: "A place to stay",
};

const when = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Lisbon" });

export default async function Messages() {
  const supabase = await db();
  const { data: messages } = await supabase
    .from("contact_messages")
    .select("id, name, email, type, message, handled, created_at")
    .order("handled")
    .order("created_at", { ascending: false })
    .limit(200);
  return (
    <>
      <PageTitle>Messages.</PageTitle>
      <p className="mb-8 max-w-[60ch] text-ui text-mute">Enquiries from the contact form, newest first. Concept project: nobody answers them.</p>
      {messages?.length ? (
        <ul className="border-t border-ink">
          {messages.map((m) => (
            <li key={m.id} className={`flex flex-col gap-3 border-b border-rule py-6 ${m.handled ? "text-mute" : ""}`}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h2 className="text-lead">
                  {m.name} <span className="text-ui text-mute">· {typeLabel[m.type] ?? m.type}</span>
                </h2>
                <span className="text-small text-mute">{when(m.created_at)}</span>
              </div>
              <a href={`mailto:${m.email}`} className="self-start text-ui underline underline-offset-4">
                {m.email}
              </a>
              <p className="max-w-[70ch] whitespace-pre-line text-ui">{m.message}</p>
              <div className="flex flex-wrap items-center gap-6">
                <form action={setHandled}>
                  <input type="hidden" name="id" value={m.id} />
                  <input type="hidden" name="handled" value={String(!m.handled)} />
                  <button className="inline-flex min-h-11 cursor-pointer items-center text-ui text-ink underline underline-offset-4">
                    {m.handled ? "Mark as new" : "Mark as handled"}
                  </button>
                </form>
                <DeleteButton action={deleteMessage} id={m.id} label="Delete message" />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-ui text-mute">No messages yet.</p>
      )}
    </>
  );
}
