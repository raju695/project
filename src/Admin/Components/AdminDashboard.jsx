import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table, Dropdown } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom'; 

function AdminCollection() {
    const [showModal, setShowModal] = useState(false);
    const [adminDetails, setAdminDetails] = useState([]); 
    const [booksIsActive, setBooksIsActive] = useState(true);
    const [issuedBooksIsActive, setIssuedBooksIsActive] = useState(false);
    const [activeTab, setActiveTab] = useState('books'); 
    const [books, setBooks] = useState([]);
    const [issuedBooks, setIssuedBooks] = useState([]);
    const [selectedDepartment, setSelectedDepartment] = useState('');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [adminName, setAdminName] = useState(''); // State for admin name
    const navigate = useNavigate();  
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
        issuedDate: '',
        returnTime: '',
        returnTimeColor: 'black',
        status: 'Issued', 
    });

    const handleShowModal = () => setShowModal(true);
    const handleCloseModal = () => setShowModal(false);

    const toggleDropdown = () => {
        setDropdownOpen(!dropdownOpen);
    };

    const handleProfile = () => {
        navigate('/UserProfile');
    };

    const handleLogout = () => {
        navigate('/');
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
        const updatedIssue = { ...newIssue, issuedDate: new Date().toLocaleString() };
        setIssuedBooks([...issuedBooks, updatedIssue]);
        setNewIssue({
            studentId: '',
            bookId: '',
            author: '',
            department: '',
            issuedDate: '',
            returnTime: '',
            returnTimeColor: 'black',
            status: 'Issued',
        });
        handleCloseModal();

        setTimeout(() => {
            updatedIssue.returnTime = new Date().toLocaleString();
            updatedIssue.returnTimeColor = 'black'; 
            setIssuedBooks((prev) => [...prev.slice(0, -1), updatedIssue]);

            setTimeout(() => {
                updatedIssue.returnTimeColor = 'red';
                updatedIssue.status = 'Not Submitted'; 
                setIssuedBooks((prev) => [...prev.slice(0, -1), updatedIssue]);
            }, 5000);
        }, 5000);
    };

    const handleDepartmentChange = (e) => {
        setSelectedDepartment(e.target.value);
    };

    useEffect(() => {
        // Simulate fetching the admin name when the component loads
        const fetchAdminName = () => {
            // Replace 'John Doe' with actual fetching logic from props, API, or localStorage
            setAdminName('raju'); 
        };
        fetchAdminName();
    }, []);

    const filteredBooks = books.filter(
        (book) => selectedDepartment === '' || book.department === selectedDepartment
    );

    const filteredIssuedBooks = issuedBooks.filter(
        (issue) => selectedDepartment === '' || issue.department === selectedDepartment
    );

    return (
        <div className="admin-collection-container">
            <div className="content">
                {/* Dynamically display the admin's name in the welcome message */}
                <h1 className="welcome1">
    Welcome to, <span className="admin-name">{adminName}</span>
</h1>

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
                                <th>S.No</th>
                                <th>Author</th>
                                <th>Book ID</th>
                                <th>Book Name</th>
                                <th>Count</th>
                                <th>Department</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredBooks.map((book, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{book.author}</td>
                                    <td>{book.bookId}</td>
                                    <td>{book.studentId}</td>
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
                                <th>S.No</th>
                                <th>Student ID</th>
                                <th>Book ID</th>
                                <th>Issued Date</th>
                                <th>Returned Time</th>
                                <th>Department</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredIssuedBooks.map((issue, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{issue.studentId}</td>
                                    <td>{issue.bookId}</td>
                                    <td>{issue.issuedDate}</td>
                                    <td style={{ color: issue.returnTimeColor }}>{issue.returnTime || "N/A"}</td>
                                    <td>{issue.department}</td>
                                    <td>
                                        <Dropdown>
                                            <Dropdown.Toggle
                                                id="dropdown-basic"
                                                style={{
                                                    backgroundColor:
                                                        issue.status === "Submitted"
                                                            ? "green"
                                                            : issue.status === "Not Submitted"
                                                            ? "red"
                                                            : "blue",
                                                    color: "white",
                                                    border: "none",
                                                }}
                                            >
                                                {issue.status}
                                            </Dropdown.Toggle>
                                            <Dropdown.Menu>
                                                <Dropdown.Item onClick={() => {
                                                    const updatedIssues = [...issuedBooks];
                                                    updatedIssues[index].status = "Issued";
                                                    setIssuedBooks(updatedIssues);
                                                }}>Issued</Dropdown.Item>
                                                <Dropdown.Item onClick={() => {
                                                    const updatedIssues = [...issuedBooks];
                                                    updatedIssues[index].status = "Not Submitted";
                                                    setIssuedBooks(updatedIssues);
                                                }}>Not Submitted</Dropdown.Item>
                                                <Dropdown.Item onClick={() => {
                                                    const updatedIssues = [...issuedBooks];
                                                    updatedIssues[index].status = "Submitted";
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
                                <Form.Label><b>Name :- </b></Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter Book Name"
                                    name="studentId"
                                    value={newBook.studentId}
                                    onChange={handleInputChange}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label><b>ID :-</b></Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter Book ID"
                                    name="bookId"
                                    value={newBook.bookId}
                                    onChange={handleInputChange}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label><b>Author :-</b></Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter Author Name"
                                    name="author"
                                    value={newBook.author}
                                    onChange={handleInputChange}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label><b>Count :-</b></Form.Label>
                                <Form.Control
                                    type="number"
                                    placeholder="Enter Count"
                                    name="count"
                                    value={newBook.count}
                                    onChange={handleInputChange}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label><b>Department :-</b></Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter Department"
                                    name="department"
                                    value={newBook.department}
                                    onChange={handleInputChange}
                                />
                            </Form.Group>
                        </Form>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleCloseModal}>Close</Button>
                        <Button variant="primary" onClick={handleAddBook}>Add Book</Button>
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
                                <Form.Label><b>Student ID :</b></Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter Student ID"
                                    name="studentId"
                                    value={newIssue.studentId}
                                    onChange={handleInputChange}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label><b>Book ID :</b></Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter Book ID"
                                    name="bookId"
                                    value={newIssue.bookId}
                                    onChange={handleInputChange}
                                />
                            </Form.Group>
                            <Form.Group className="mb-3">
                                <Form.Label><b>Department :</b></Form.Label>
                                <Form.Select
                                    name="department"
                                    value={newIssue.department}
                                    onChange={handleInputChange}
                                >
                                    <option value="">Select Department</option>
                                    <option>CME</option>
                                    <option>ECE</option>
                                    <option>EEE</option>
                                    <option>ME</option>
                                    <option>AA</option>
                                    <option>DAU</option>
                                    <option>DCE</option>
                                </Form.Select>
                            </Form.Group>
                        </Form>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleCloseModal}>Close</Button>
                        <Button variant="primary" onClick={handleAddIssue}>Add Issue</Button>
                    </Modal.Footer>
                </Modal>
            </div>
        </div>
    );
}

export default AdminCollection;
