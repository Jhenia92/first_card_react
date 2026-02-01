import styled from "styled-components";
import cardImg from "./assets/Rectangle.png";
import { GlobalStyles } from "./styles/GlobalStyles";
import { BtnGroup, StyledButton } from "./components/Button.styled";
import { myTheme } from "./components/Theme.styled";
function App() {
  return (
    <>
      <GlobalStyles />

      <Container>
        <Box>
          <img src={cardImg}></img>
          <TitleStyle>Headline</TitleStyle>
          <TitleDiscrip>
            Faucibus. Faucibus. Sit sit sapien sit tempusrisu ut. Sit molestie
            ornare in venen.
          </TitleDiscrip>
          <BtnGroup>
            <StyledButton color={myTheme.colors.primary} $btnType="primary">
              See more
            </StyledButton>
            <StyledButton color={myTheme.colors.secondary} $btnType="outlined">
              Save
            </StyledButton>
          </BtnGroup>
        </Box>
      </Container>
    </>
  );
}

export default App;

const Container = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
`;

const Box = styled.div`
  display: flex;
  flex-direction: column;
  padding: 10px;
  max-width: 300px;
  min-height: 350px;
  border-radius: 15px;
  border: 1px solid #eee;
  box-shadow: 10px 20px 20px 10px rgba(0, 0, 0, 0.1);
  background-color: #fff;
`;

const TitleStyle = styled.h2`
  --font-family: "Inter", sans-serif;
  color: #000000;
  padding: 10px;
  margin: 0px;
`;

const TitleDiscrip = styled.p`
  color: gray;
  --font-family: "Inter", sans-serif;
  padding: 0px 20px 20px 10px;
`;
