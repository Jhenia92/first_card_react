import styled from "styled-components";
import { myTheme } from "./Theme.styled";
import { css } from "styled-components";

type StyledButtonPropsType = {
  $btnType: "primary" | "outlined";
  color?: string;
};

export const StyledButton = styled.button<StyledButtonPropsType>`
  border: none;
  padding: 10px 20px;
  font-size: 10px;
  font-weight: bold;
  min-width: 86px;
  color: ${myTheme.colors.grey.light};
  background-color: yellow;

  &:hover {
    background-color: #1b3ad6;
    cursor: pointer;
  }
  // primary
  ${(props) =>
    props.$btnType === "outlined" &&
    css<StyledButtonPropsType>`
      border: 2px solid ${(props) => props.color || "#fb3f78"};
      color: ${(props) => props.color || "#fb3f78"};
      background-color: transparent;
    `}
  // outlined
    ${(props) =>
    props.$btnType === "primary" &&
    css<StyledButtonPropsType>`
      border: 2px solid ${(props) => props.color || "#fb3f78"};
      color: ${(props) => props.color || "#fb3f78"};
      background-color: transparent;

      &: hover {
        border-color: #4053cc;
        color: #4053cc;
        background-color: transparent;
      
      `}
`;

export const BtnGroup = styled.div`
  display: flex;
  flex-direction: row;
  gap: 12px;
  margin-bottom: 20px;
  padding-left: 10px;
`;
