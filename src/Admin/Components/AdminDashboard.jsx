import React, { useState } from 'react';
import { Modal, Button, Form, Table, Dropdown } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';  // Import useNavigate for navigation

function AdminDashboard() {
    const [showModal, setShowModal] = useState(false);
    const[adminDetails, setAdminDetails] = useState([]);
    const [booksIsActive, setBooksIsActive] = useState(true);
    const [issuedBooksIsActive, setIssuedBooksIsActive] = useState(false);
    const [activeTab, setActiveTab] = useState('books'); // To toggle between Books and Issued Books
    const [books, setBooks] = useState([]);
    const [issuedBooks, setIssuedBooks] = useState([]); // For storing issued books
    const [selectedDepartment, setSelectedDepartment] = useState('');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const navigate = useNavigate();  // For filtering by department
    const [newBook, setNewBook] = useState({
        studentId: '',
        bookId: '',
        author: '',
        count: 1,
        department: '',
    });
    const [newIssue, setNewIssue] = useState({
        studentId: '',
        bookId: '',
        author: '',
        department: '',
        status: 'pending', // For action column status
    });

    const handleShowModal = () => setShowModal(true);
    const handleCloseModal = () => setShowModal(false);

    const toggleDropdown = () => {
        setDropdownOpen(!dropdownOpen);
    };

    const handleProfile = () => {
        // Navigate to profile page
        navigate('/UserProfile');
    };

    const handleLogout = () => {
        // Handle logout functionality
        navigate('/')
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (activeTab === 'books') {
            setNewBook({ ...newBook, [name]: value });
        } else {
            setNewIssue({ ...newIssue, [name]: value });
        }
    };

    const activeChange1 = () => {
        setActiveTab('books');
        setBooksIsActive(true);
        setIssuedBooksIsActive(false);
    };

    const activeChange2 = () => {
        setActiveTab('issuedBooks');
        setIssuedBooksIsActive(true);
        setBooksIsActive(false);
    };

    const handleAddBook = () => {
        setBooks([...books, newBook]);
        setNewBook({
            studentId: '',
            bookId: '',
            author: '',
            count: 1,
            department: '',
        });
        handleCloseModal();
    };

    const handleAddIssue = () => {
        setIssuedBooks([...issuedBooks, newIssue]);
        setNewIssue({
            studentId: '',
            bookId: '',
            author: '',
            department: '',
            status: 'pending',
        });
        handleCloseModal();
    };

    const handleDepartmentChange = (e) => {
        setSelectedDepartment(e.target.value); // Update selected department
    };

    // Filter books or issued books based on the selected department
    const filteredBooks = books.filter(
        (book) => selectedDepartment === '' || book.department === selectedDepartment
    );

    const filteredIssuedBooks = issuedBooks.filter(
        (issue) => selectedDepartment === '' || issue.department === selectedDepartment
    );

    return (
        <div className="admin-collection-container">
            <div className="content">
                <div className="header">
                    <div className="button-group">
                        <button onClick={activeChange1} className={booksIsActive ? 'active' : 'tab-button'}>
                            Books
                        </button>
                        <button onClick={activeChange2} className={issuedBooksIsActive ? 'active' : 'tab-button'}>
                            Issued Books
                        </button>
                    </div>
                    <div className="right-controls">
                        <Form.Select value={selectedDepartment} onChange={handleDepartmentChange} className="dropdown">
                            <option value="">All Departments</option>
                            <option>DCME</option>
                            <option>DECE</option>
                            <option>DEEE</option>
                            <option>DME</option>
                            <option>DAU</option>
                            <option>DAA</option>
                            <option>DCE</option>
                        </Form.Select>
                        <button onClick={handleShowModal} className="add-button">
                            Add
                        </button>
                    </div>
                </div>

                {/* Conditional content based on active tab */}
                {activeTab === 'books' ? (
                    <Table striped bordered hover className="table">
                        <thead>
                            <tr>
                                <th>Book Name</th>
                                <th>Book ID</th>
                                <th>Author</th>
                                <th>Count</th>
                                <th>Department</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredBooks.map((book, index) => (
                                <tr key={index}>
                                    <td>{book.studentId}</td>
                                    <td>{book.bookId}</td>
                                    <td>{book.author}</td>
                                    <td>{book.count}</td>
                                    <td>{book.department}</td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                ) : (
                    <Table striped bordered hover className="table">
                        <thead>
                            <tr>
                                <th>Student ID</th>
                                <th>Book ID</th>
                                <th>Author</th>
                                <th>Department</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredIssuedBooks.map((issue, index) => (
                                <tr key={index}>
                                    <td>{issue.studentId}</td>
                                    <td>{issue.bookId}</td>
                                    <td>{issue.author}</td>
                                    <td>{issue.department}</td>
                                    <td>
                                        <Dropdown>
                                            <Dropdown.Toggle id="dropdown-basic">
                                                {issue.status}
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu>
                                                <Dropdown.Item onClick={() => {
                                                    const updatedIssues = [...issuedBooks];
                                                    updatedIssues[index].status = 'issued';
                                                    setIssuedBooks(updatedIssues);
                                                }}>Issued</Dropdown.Item>
                                                <Dropdown.Item onClick={() => {
                                                    const updatedIssues = [...issuedBooks];
                                                    updatedIssues[index].status = 'not submitted';
                                                    setIssuedBooks(updatedIssues);
                                                }}>Not Submitted</Dropdown.Item>
                                                <Dropdown.Item onClick={() => {
                                                    const updatedIssues = [...issuedBooks];
                                                    updatedIssues[index].status = 'submit';
                                                    setIssuedBooks(updatedIssues);
                                                }}>Submitted</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                )}
                
                {/* Add New Book Modal */}
                <Modal show={showModal && activeTab === 'books'} onHide={handleCloseModal} centered>
                    <Modal.Header closeButton>
                        <Modal.Title><p className='modeltitle'>Add New Book</p></Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Form className="modalView">
                            <Form.Group className="mb-3">
                                <Form.Label><b>Name </b></Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter Book Name"
                                    name="studentId"
                                    value={newBook.studentId}
                                    onChange={handleInputChange}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label><b>ID</b></Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter Book ID"
                                    name="bookId"
                                    value={newBook.bookId}
                                    onChange={handleInputChange}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label><b>Author</b></Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter Author"
                                    name="author"
                                    value={newBook.author}
                                    onChange={handleInputChange}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label><b>Count</b></Form.Label>
                                <Form.Control
                                    type="number"
                                    placeholder="Enter Book Count"
                                    name="count"
                                    value={newBook.count}
                                    onChange={handleInputChange}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label><b>Department</b></Form.Label>
                                <Form.Select
                                    name="department"
                                    value={newBook.department}
                                    onChange={handleInputChange}
                                >
                                    <option value=""></option>
                                    <option>DCME</option>
                                    <option>DECE</option>
                                    <option>DEEE</option>
                                    <option>DME</option>
                                    <option>DAU</option>
                                    <option>DAA</option>
                                    <option>DCE</option>
                                </Form.Select>
                            </Form.Group>
                        </Form>
                    </Modal.Body>
                    <Modal.Footer>
                        <button classname="secondary" onClick={handleCloseModal}>
                            Close
                        </button>
                        <button classname="primary" onClick={handleAddBook}>
                            Add Book
                        </button>
                    </Modal.Footer>
                </Modal>

                {/* Add New Issue Modal */}
                <Modal show={showModal && activeTab === 'issuedBooks'} onHide={handleCloseModal} centered>
                    <Modal.Header closeButton>
                        <Modal.Title><p className='modeltitle'>Add New Issue</p></Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Form className="modalView">
                            <Form.Group className="mb-3">
                                <Form.Label><b>Student ID</b></Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter Student ID"
                                    name="studentId"
                                    value={newIssue.studentId}
                                    onChange={handleInputChange}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label><b>Book ID</b></Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter Book ID"
                                    name="bookId"
                                    value={newIssue.bookId}
                                    onChange={handleInputChange}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label><b>Author</b></Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter Author"
                                    name="author"
                                    value={newIssue.author}
                                    onChange={handleInputChange}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label><b>Department</b></Form.Label>
                                <Form.Select
                                    name="department"
                                    value={newIssue.department}
                                    onChange={handleInputChange}
                                >
                                    <option value=""></option>
                                    <option>DCME</option>
                                    <option>DECE</option>
                                    <option>DEEE</option>
                                    <option>DME</option>
                                    <option>DAU</option>
                                    <option>DAA</option>
                                    <option>DCE</option>
                                </Form.Select>
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label><b>Status</b></Form.Label>
                                <Form.Select
                                    name="status"
                                    value={newIssue.status}
                                    onChange={handleInputChange}
                                >
                                    <option value=""></option>
                                    <option>Issued</option>
                                    <option>Not Submitted</option>
                                    <option>Submitted</option>
                                </Form.Select>
                            </Form.Group>
                        </Form>
                    </Modal.Body>
                    <Modal.Footer>
                        <button className="secondary" onClick={handleCloseModal}>
                            Close
                        </button>
                        <button className="primary" onClick={handleAddIssue}>
                            Add Issue
                        </button>
                    </Modal.Footer>
                </Modal>
            </div>
            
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
}

export default AdminDashboard;