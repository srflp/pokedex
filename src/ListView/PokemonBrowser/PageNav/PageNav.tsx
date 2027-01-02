import { PageNumberInput } from "./PageNumberInput";
import { Flex } from "../../../components/BaseComponents";
import { Button } from "../../../components/Button";
import { useListSearch } from "../../useListSearch";
import styles from "./PageNav.module.css";

interface Props {
  totalPages: number;
  /** Called when a button changes the page. */
  onPageChange?: () => void;
}

export const PageNav = (props: Props) => {
  const [search, setSearch] = useListSearch();

  const setPage = (next: number) => {
    setSearch({ page: next });
    props.onPageChange?.();
  };

  return (
    <nav class={styles.nav}>
      <Flex>
        <Button onClick={() => setPage(1)} hide={search.page === 1}>
          &lt;&lt;
        </Button>
        <Button onClick={() => setPage(search.page - 1)} hide={search.page === 1}>
          &lt; prev
        </Button>
      </Flex>
      <label class={styles.pageNumber}>
        page <PageNumberInput totalPages={props.totalPages} />/{props.totalPages}
      </label>
      <Flex>
        <Button onClick={() => setPage(search.page + 1)} hide={search.page === props.totalPages}>
          next &gt;
        </Button>
        <Button onClick={() => setPage(props.totalPages)} hide={search.page === props.totalPages}>
          &gt;&gt;
        </Button>
      </Flex>
    </nav>
  );
};
