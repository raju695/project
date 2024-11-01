import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Table, Modal, Button } from 'react-bootstrap';
import axios from 'axios';
import { FaUserCircle } from 'react-icons/fa';

const UserDashboard = ({ studentId }) => {
    const [activeTab, setActiveTab] = useState('allBooks');
    const [searchTerm, setSearchTerm] = useState('');
    const [books, setBooks] = useState([]);
    const [issuedBooks, setIssuedBooks] = useState([]);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [showProfileDropdown, setShowProfileDropdown] = useState(false);
    const [loadingProfile, setLoadingProfile] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [booksPerPage] = useState(6);
    const isAuthenticated = localStorage.getItem('studentAuthenticated') === 'true';

    // Retrieve admin details from localStorage
    const email = localStorage.getItem('email') || 'guest@example.com';
    const username = email.split('@')[0].replace(/[0-9]/g, '');

    const adminDetails = {
        username: username || 'Guest',
        email: email,
    };

    const navigate = useNavigate();
    useEffect(() => {
        const fetchIssuedBooks = async () => {
            try {
                const token = localStorage.getItem('token'); // Assuming the token is stored in localStorage
                const response = await axios.get('http://localhost:8000/myapp/issues/', {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });
                setIssuedBooks(response.data);
            } catch (error) {
                console.error('Error fetching issued books:', error);
            }
        };

        fetchIssuedBooks(); // Add this line to call the function
    }, []);


    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await axios.get('http://localhost:8000/myapp/books/');
                setBooks(response.data);
            } catch (error) {
                console.error('Error fetching all books:', error);
            }
        };

        fetchBooks();
    }, []);

    const loadProfileDetails = () => {
        setLoadingProfile(true);
        setShowProfileModal(true);
        setLoadingProfile(false);
    };

    const handleLogout = () => {
        localStorage.removeItem('username');
        localStorage.removeItem('email');
        navigate('/');
    };

    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    const handleNextPage = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const handlePreviousPage = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };

    const filteredMyBooks = issuedBooks.filter(issuedBook =>
        issuedBook && issuedBook.studentId === studentId
    );

    const filteredAllBooks = books.filter(book =>
        book.book_name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Calculate total pages for pagination
    const totalPages = Math.ceil(filteredAllBooks.length / booksPerPage);

    // Get the index of the first and last book for the current page
    const indexOfLastBook = currentPage * booksPerPage;
    const indexOfFirstBook = indexOfLastBook - booksPerPage;
    const currentBooksToDisplay = filteredAllBooks.slice(indexOfFirstBook, indexOfLastBook);

    const renderAllBooksTable = () => (
        <Table striped bordered hover className="book-table">
            <thead>
                <tr>
                    <th>S.No</th>
                    <th>Book ID</th>
                    <th>Book Name</th>
                    <th>Author</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                {filteredAllBooks.length === 0 ? (
                    <tr>
                        <td colSpan="5" className="text-center">No books found</td>
                    </tr>
                ) : (
                    currentBooksToDisplay.map((book, index) => {
                        const isIssued = issuedBooks.some(issuedBook => issuedBook.book_id === book.book_id);
                        const status = isIssued ? 'Inactive' : 'Active';

                        return (
                            <tr key={book.book_id}>
                                <td>{indexOfFirstBook + index + 1}</td>
                                <td>{book.book_id}</td>
                                <td>{book.book_name}</td>
                                <td>{book.author}</td>
                                <td className={isIssued ? 'status-inactive' : 'status-active'} style={{ color: isIssued ? 'red' : 'green' }}>
                                    {status}
                                </td>
                            </tr>
                        );
                    })
                )}
            </tbody>
        </Table>
    );

    const renderMyBooksTable = () => (
        <Table striped bordered hover className="book-table">
            <thead>
                <tr>
                    <th>S.No</th>
                    <th>Student ID</th>
                    <th>Book Name</th>
                    <th>Status</th>
                    <th>Issue Date</th>
                    <th>Return Date</th>
                </tr>
            </thead>
            <tbody>
                {filteredMyBooks.length === 0 ? (
                    <tr>
                        <td colSpan="6" className="text-center">No My Books Data</td>
                    </tr>
                ) : (
                    filteredMyBooks.map((issuedBook, index) => {
                        const bookDetails = books.find(book => book.book_id === issuedBook.book_id);
                        const isExpired = issuedBook.return_date && new Date() > new Date(issuedBook.return_date);
                        const isSubmitted = issuedBook.isSubmitted;

                        let statusClass = '';
                        let statusDisplay = '';

                        if (isSubmitted) {
                            statusClass = 'status-submitted';
                            statusDisplay = 'Submitted';
                        } else if (isExpired) {
                            statusClass = 'status-not-submitted';
                            statusDisplay = 'Not Submitted';
                        } else {
                            statusClass = 'status-issued';
                            statusDisplay = '-';
                        }

                        return (
                            <tr key={issuedBook.id} className={statusClass}>
                                <td>{index + 1}</td>
                                <td>{issuedBook.student_id}</td>
                                <td>{bookDetails ? bookDetails.book_name : 'N/A'}</td>
                                <td style={{ color: statusDisplay === 'Submitted' ? 'green' : statusDisplay === 'Not Submitted' ? 'red' : 'black' }}>
                                    {statusDisplay}
                                </td>
                                <td>{issuedBook.issued_date ? new Date(issuedBook.issued_date).toLocaleDateString('en-GB') : "Invalid Date"}</td>
                                <td>{issuedBook.return_date ? new Date(issuedBook.return_date).toLocaleDateString('en-GB') : "N/A"}</td>
                            </tr>
                        );
                    })
                )}
            </tbody>
        </Table>
    );

    return (
        <div className="user-collection">
            <h1 className='text1'>
                <span>Welcome,</span> <span> {adminDetails.username} !</span></h1>
            <div className="controls">
                <div className="left-controls">
                    <button
                        className={`tab ${activeTab === 'myBooks' ? 'active' : ''}`}
                        onClick={() => setActiveTab('myBooks')}
                    >
                        My Books
                    </button>
                    <button
                        className={`tab ${activeTab === 'allBooks' ? 'active' : ''}`}
                        onClick={() => setActiveTab('allBooks')}
                    >
                        All Books
                    </button>
                </div>
                <div className="right-controls">
                    <input
                        className="search-bar"
                        type="text"
                        placeholder="Search by Book Name"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <div className="profile-dropdown">
                        <button className="profile-button" onClick={() => {
                            setShowProfileDropdown(!showProfileDropdown);
                            if (!showProfileModal) {
                                loadProfileDetails();
                            }
                        }}>
                            <FaUserCircle size={30} />
                        </button>
                        {/* {showProfileDropdown && (
                            <div className="profile-menu">
                                <div className="profile-info">
                                    <strong>{adminDetails.username}</strong>
                                    <p>{adminDetails.email}</p>
                                </div>
                                <button className="profile-item" onClick={handleLogout}>Logout</button>
                                <button className="profile-item" onClick={() => setShowProfileModal(true)}>Profile</button>
                            </div>
                        )} */}
                    </div>
                </div>
            </div>
            {activeTab === 'myBooks' && renderMyBooksTable()}
            {activeTab === 'allBooks' && (
                <>
                    {renderAllBooksTable()}
                    <div className="pagination-controls">
                        <button
                            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                            disabled={currentPage === 1}
                        >
                            ◀
                        </button>
                        {[...Array(totalPages).keys()].map((pageIndex) => (
                            <button
                                key={pageIndex}
                                className={currentPage === pageIndex + 1 ? 'active' : ''}
                                onClick={() => setCurrentPage(pageIndex + 1)}
                            >
                                {pageIndex + 1}
                            </button>
                        ))}
                        <button
                            onClick={() => setCurrentPage((prev) => Math.min(prev + 1))}
                            disabled={currentPage >= totalPages}
                        >
                            ▶
                        </button>
                    </div>
                </>
            )}
            <Modal show={showProfileModal} onHide={() => setShowProfileModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Profile Details</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {loadingProfile ? (
                        <div>Loading...</div>
                    ) : (
                        <div>
                            <h5>Username: {adminDetails.username}</h5>
                            <h5>Email: {adminDetails.email}</h5>
                        </div>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button onClick={handleLogout}>Logout</Button>
                    <Button variant="secondary" onClick={() => setShowProfileModal(false)}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default UserDashboard;
