import { useState } from "react";
import "./App.css";

export default function App() {
  const [pincode, setPincode] = useState("");
  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [filter, setFilter] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLookup = async () => {
    setError("");
    setData([]);
    setFilteredData([]);

    if (pincode.length !== 6) {
      setError("Pincode must be 6 digits");
      return;
    }

    try {
      setLoading(true);
      const res = await fetch(
        `https://api.postalpincode.in/pincode/${pincode}`
      );
      const result = await res.json();
      setLoading(false);

      if (result[0].Status !== "Success") {
        setError(result[0].Message);
        return;
      }

      setMessage(result[0].Message);
      setData(result[0].PostOffice);
      setFilteredData(result[0].PostOffice);
    } catch {
      setLoading(false);
      setError("Failed to fetch data");
    }
  };

  const handleFilter = (e) => {
    const value = e.target.value;
    setFilter(value);

    const filtered = data.filter((item) =>
      item.Name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredData(filtered);
  };

  return (
    <div className="container">
      <h2>Enter Pincode</h2>

      <input
        type="text"
        placeholder="Pincode"
        value={pincode}
        onChange={(e) => setPincode(e.target.value)}
      />

      <button onClick={handleLookup}>Lookup</button>

      {loading && <div className="loader"></div>}
      {error && <p className="error">{error}</p>}

      {data.length > 0 && (
        <>
          <p><strong>Pincode:</strong> {pincode}</p>
          <p><strong>Message:</strong> {message}</p>

          <div className="filter-box">
            
            <input
              type="text"
              placeholder="🔍Filter"
              value={filter}
              onChange={handleFilter}
            />
          </div>

          {filteredData.length === 0 ? (
            <p className="error">
              Couldn’t find the postal data you’re looking for…
            </p>
          ) : (
            <div className="grid">
              {filteredData.map((item, index) => (
                <div className="card" key={index}>
                  <p><strong>Name:</strong> {item.Name}</p>
                  <p><strong>Branch Type:</strong> {item.BranchType}</p>
                  <p><strong>Delivery Status:</strong> {item.DeliveryStatus}</p>
                  <p><strong>District:</strong> {item.District}</p>
                  <p><strong>Division:</strong> {item.Division}</p>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
