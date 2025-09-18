import { useEffect, useState } from "react";

type dropValuesType = {
  name: string;
  longitude: number;
  latitude: number;
  admin1: string;
  country: string;
};

export default function Input({
  setCity,
  setCoordinates,
}: {
  setCity: any;
  setCoordinates: any;
}) {
  const [value, setValue] = useState("");
  const [dropValues, setDropValues] = useState<dropValuesType[]>([]);

  const fetchCoordinates = async () => {
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${value}&count=3`
      );
      const coor = await res.json();
      if (!coor.results) {
        setDropValues([]);
        return;
      }
      setDropValues(coor.results);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchCoordinates();
  }, [value]);

  console.log("values: ----", dropValues);

  return (
    <div className="input-container">
      <div className="search-input">
        <input
          placeholder="search for a city"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button
          onClick={() => {
            setCity(value);
            setValue("");
          }}
        >
          Search
        </button>
      </div>

      <div className="drop-container">
        <div className={`dropdown${dropValues.length > 0 ? " open" : ""}`}>
          {dropValues.length > 0 &&
            dropValues.map((el, idx) => {
              return (
                <div
                  key={idx}
                  className="dropdown-value"
                  onClick={() => {
                    setCoordinates({
                      latitude: el.latitude,
                      longitude: el.longitude,
                    });
                    setCity(el.name);
                    setValue("");
                  }}
                  style={{ cursor: "pointer" }}
                >
                  {el.name}, {el.admin1}, {el.country}
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
