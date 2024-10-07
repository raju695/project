import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';  // Import useNavigate for navigation

const UserDashboard = ({ adminDetails = {} }) => {
    const [activeTab, setActiveTab] = useState('allBooks');
    const [searchTerm, setSearchTerm] = useState('');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const navigate = useNavigate();  // Initialize useNavigate

    // Placeholder for actual data (to be fetched from an API)
    const allBooksData = [];  // No default data
    const myBooksData = [];  // No default data

    const handleTabChange = (tab) => {
        setActiveTab(tab);
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const toggleDropdown = () => {
        setDropdownOpen(!dropdownOpen);
    };

    const handleProfile = () => {
        // Navigate to profile page
        navigate('/UserProfile');
    };

    const handleLogout = () => {
        // Handle logout functionality
        navigate('/');
    };

    const filteredAllBooks = allBooksData.filter(book =>
        book.bookName?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredMyBooks = myBooksData.filter(book =>
        book.bookName?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="user-collection">
            <h1 className='welcome'>Welcome To The UserDashboard</h1>
            <div className="controls">
                <div className="left-controls">
                    <button
                        className={`tab ${activeTab === 'myBooks' ? 'active' : ''}`}
                        onClick={() => handleTabChange('myBooks')}
                    >
                        My books
                    </button>
                    <button
                        className={`tab ${activeTab === 'allBooks' ? 'active' : ''}`}
                        onClick={() => handleTabChange('allBooks')}
                    >
                        All books
                    </button>
                </div>
                <div className="right-controls">
                    <select className="filter-dropdown">
                        <option value="CME">CME</option>
                        <option value="ECE">ECE</option>
                        <option value="EEE">EEE</option>
                        <option value="ME">ME</option>
                        <option value="AA">AA</option>
                    </select>
                    <input
                        className="search-bar"
                        type="text"
                        placeholder="Search"
                        value={searchTerm}
                        onChange={handleSearchChange}
                    />
                </div>
            </div>

            <table className="book-table">
                <thead>
                    {activeTab === 'allBooks' ? (
                        <tr>
                            <th>Book ID</th>
                            <th>Status</th>
                            <th>Author</th>
                            <th>Book Name</th>
                        </tr>
                    ) : (
                        <tr>
                            <th>Issued Date</th>
                            <th>Book ID</th>
                            <th>Book Name</th>
                            <th>Department</th>
                        </tr>
                    )}
                </thead>
                <tbody>
                    {activeTab === 'allBooks' ? (
                        filteredAllBooks.map((book, index) => (
                            <tr key={index}>
                                <td>{book.bookId}</td>
                                <td className={book.status === 'Active' ? 'status-active' : 'status-inactive'}>
                                    {book.status}
                                </td>
                                <td>{book.author}</td>
                                <td>{book.bookName}</td>
                            </tr>
                        ))
                    ) : (
                        filteredMyBooks.map((book, index) => (
                            <tr key={index}>
                                <td>{book.issuedDate}</td>
                                <td>{book.bookId}</td>
                                <td>{book.bookName}</td>
                                <td>{book.department}</td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>

            <div className="navbar-right">
                <div className="profile-section" onClick={toggleDropdown}>
                    {adminDetails.imagePreview ? (
                        <img
                            src={adminDetails.imagePreview}
                            alt="Profile Preview"
                            className="profileAU"
                        />
                    ) : (
                        <div className="noImageAU">No Image</div>
                    )}
                </div>

                {dropdownOpen && (
                    <div className="dropdown-menu show">
                        <div className="profile-details">
                            {adminDetails.imagePreview ? (
                                <img
                                    src={adminDetails.imagePreview}
                                    alt="Profile Preview"
                                    className="profileAU"
                                />
                            ) : (
                                <div>No Image</div>
                            )}
                            <div className="profile-info">
                                <h4>{adminDetails.name}</h4>
                                <p>{adminDetails.role}</p>
                            </div>
                        </div>
                        <ul className="dropdown-list">
                            <li onClick={handleProfile}>
                                <i className="bi bi-person"></i> Profile
                            </li>
                            <li onClick={handleLogout}>
                                <i className="bi bi-box-arrow-right"></i> Logout
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserDashboard;
