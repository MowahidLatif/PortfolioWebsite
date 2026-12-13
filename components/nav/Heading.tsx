import styles from "./heading.module.scss";
import { MyLinks } from "./components/MyLinks";
import { OutlineButton } from "../buttons/OutlineButton";

export const Heading = () => {
  return (
    <header className={styles.heading}>
      <MyLinks />
      <OutlineButton onClick={() => window.open("/Mowahid_Latif_SWE_Resume.pdf", "_blank", "noopener,noreferrer")}>
        My Resume
      </OutlineButton>
    </header>
  );
};
