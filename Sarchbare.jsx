import { FaSearch } from 'react-icons/fa';

const SearchBar = ({ value, onChange, placeholder = 'Search...' }) => (
  <div className="input-group" style={{ maxWidth: 320 }}>
    <span className="input-group-text bg-white"><FaSearch className="text-secondary" /></span>
    <input
      className="form-control"
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
);

export default SearchBar;