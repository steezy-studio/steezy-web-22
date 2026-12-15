import styled from "styled-components";
import { breakpoint } from "../helpers/consts";
import { spaces } from "../helpers/spaces";

export const StyledPrivacyPolicy = styled.div`
  margin-top: ${spaces.xxl}px;
  margin-bottom: ${spaces.xxl}px;
  display: grid;
  row-gap: ${spaces.xl}px;
  max-width: 760px;
  ${breakpoint.tabletPortrait} {
    margin-top: ${spaces.xl}px;
    row-gap: ${spaces.l}px;
  }
`;

export const PrivacySection = styled.section`
  display: grid;
  row-gap: ${spaces.s}px;
  p,
  li {
    max-width: 760px;
  }
  ul {
    padding-left: 1.2em;
    display: grid;
    row-gap: ${spaces.xxs}px;
  }
`;
