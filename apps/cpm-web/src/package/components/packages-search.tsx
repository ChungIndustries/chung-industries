import { InputGroup, InputGroupInput, InputGroupLabel } from "@workspace/ui/components/input-group";
import { Search } from "lucide-react";
import { useId } from "react";

export function PackagesSearch({
  query,
  onQueryChange,
}: {
  query: string;
  onQueryChange: (query: string) => void;
}) {
  const inputId = useId();

  return (
    <search className="mt-6 block">
      <InputGroup className="bg-card dark:bg-card h-10">
        <InputGroupLabel htmlFor={inputId}>
          <Search aria-hidden="true" />
          <span className="sr-only">Search packages</span>
        </InputGroupLabel>
        <InputGroupInput
          id={inputId}
          type="search"
          value={query}
          placeholder="Search packages"
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </InputGroup>
    </search>
  );
}
