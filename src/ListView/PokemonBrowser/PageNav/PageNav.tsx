import { PageNumberInput } from "./PageNumberInput";
import { Flex } from "../../../components/BaseComponents";
import { Button } from "../../../components/Button";
import { useListSearch } from "../../useListSearch";
import styles from "./PageNav.module.css";

interface Props {
  /** Tells the navigations on a page apart in screen readers. */
  label: string;
  page: number;
  totalPages: number;
  /** Called when a button changes the page. */
  onPageChange?: () => void;
}

export const PageNav = (props: Props) => {
  const [, setSearch] = useListSearch();

  const setPage = (next: number) => {
    setSearch({ page: next });
    props.onPageChange?.();
  };

  return (
    <nav class={styles.nav} aria-label={props.label}>
      <Flex>
        <Button onClick={() => setPage(1)} hide={props.page === 1}>
          &lt;&lt;
        </Button>
        <Button onClick={() => setPage(props.page - 1)} hide={props.page === 1}>
          &lt; prev
        </Button>
      </Flex>
      <label class={styles.pageNumber}>
        page <PageNumberInput page={props.page} totalPages={props.totalPages} />/{props.totalPages}
      </label>
      <Flex>
        <Button onClick={() => setPage(props.page + 1)} hide={props.page === props.totalPages}>
          next &gt;
        </Button>
        <Button onClick={() => setPage(props.totalPages)} hide={props.page === props.totalPages}>
          &gt;&gt;
        </Button>
      </Flex>
    </nav>
  );
};
