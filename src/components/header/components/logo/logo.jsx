import { Link } from 'react-router-dom';
import { Icon } from '../../../../components';
import styled from 'styled-components';

const LargeText = styled.div`
  font-size: 48px;
  font-weight: 600;
  line-height: 48px;
  // margin-top: 17px;
  margin-top: 11px;
`;

const SmallText = styled.div`
  font-size: 18px;
  font-weight: bold;
`;

const LogoContainer = ({ className }) => (
  <Link className={className} to="/">
    <Icon id="fa-code" size="70px" margin="0 10px 0 0" />
    <div>
      <LargeText>Блог</LargeText>
      <SmallText>веб-разработчика</SmallText>
    </div>
  </Link>
);

export const Logo = styled(LogoContainer)`
  display: flex;
  margin-top: -21px;
`;

// fetch(
// 	'https://api.openweathermap.org/data/2.5/weather?q=Moscow&units=metric&lang=ru&appid=812b6b2be100c34af1784cadb892d18d',
// )
// 	.then((res) => res.json())
// 	.then(({ name, main, weather }) => {
// 		setCity(name);
// 		setTemperature(Math.round(main.temp));
// 		setWeather(weather[0].description);
// 	});

// fetch(
//   'https://api.openweathermap.org/data/2.5/weather?q=Moscow&units=metric&lang=ru&appid=812b6b2be100c34af1784cadb892d18d',
// )
//   .then((data) => data.json())
//   .then(console.log);
