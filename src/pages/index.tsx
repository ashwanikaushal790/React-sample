import { useEffect, useState } from "react";
import { Form } from "react-bootstrap";
import { BsSearch } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "../redux/store";
import { getWeatherData } from "../redux/weather";
import styles from "./styles.module.scss";

const Home = () => {
  const dispatch = useDispatch<AppDispatch>();

  // ===== use selectors ======
  const weatherState = useSelector((state: any) => state?.weather);
  const response = weatherState?.response;
  const status = weatherState?.status;

  // ======= use state ===========
  const [inputLocation, setInputLocation] = useState("London");

  // ====== functions ============
  const handleSearch = (event) => {
    setInputLocation(event.target.value);
  };
  const handleApiCall = async () => {
    dispatch(getWeatherData(inputLocation));
  };

  useEffect(() => {
    handleApiCall();
  }, []);

  return (
    <div
      className={styles.homePage}
      style={{ backgroundImage: "url(/images/weather.jpg)" }}
    >
      <div className={styles.homePage_inner}>
        <form
          className={styles.searchBar}
          onSubmit={(e) => {
            e.preventDefault();
            handleApiCall();
          }}
        >
          <Form.Control
            type="search"
            placeholder="Search"
            className="me-2"
            aria-label="Search"
            value={inputLocation}
            onChange={handleSearch}
          />
          <button type="submit">
            <BsSearch />
          </button>
        </form>

        {status === "loading" ? (
          <div className={styles.loading}>loading...</div>
        ) : (
          <div className={styles.weatherData}>
            <h1>
              {`${response?.current?.temp_f} °F`} (
              {`${response?.current?.condition?.text}`})
            </h1>
            <h3>{response?.location?.country}</h3>
            <h3>{response?.location?.region}</h3>
            <p>{response?.current?.weather_descriptions}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Home;
