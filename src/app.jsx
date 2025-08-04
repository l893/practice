import styled from 'styled-components';

const Div = styled.div`
  background-color: #2bff00;
`;

export const App = () => {
  return (
    <>
      <Div>
        <i className="fa fa-user" aria-hidden="true"></i>
        <div>123</div>
      </Div>
    </>
  );
};
