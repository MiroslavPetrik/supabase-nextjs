import { Row } from "./footer";

import { DenyButton } from "./submit-button";
import { AllowAccessButton } from "./submit-button";

export function FooterSkeleton() {
  return (
    <Row>
      <DenyButton disabled />
      <AllowAccessButton disabled />
    </Row>
  );
}
