import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Presentation } from "@/components/presentation";

type GiftSearch = {
  to: string;
  org: string;
  from: string;
  note: string;
  edit: boolean;
};

function clip(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/\s+/g, " ").trim().slice(0, max);
}

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): GiftSearch => ({
    to: clip(search.to, 48),
    org: clip(search.org, 64),
    from: clip(search.from, 48),
    note: clip(search.note, 180),
    edit: search.edit === true || search.edit === "1" || search.edit === "true",
  }),
  component: Home,
});

function Home() {
  const search = Route.useSearch();
  const navigate = useNavigate();

  return (
    <Presentation
      to={search.to}
      org={search.org}
      from={search.from}
      note={search.note}
      editing={search.edit}
      onPreview={(to, org, from, note) => {
        void navigate({ to: "/", search: { to, org, from, note, edit: true } });
      }}
    />
  );
}
