import React, { useState, useEffect } from 'react';
import { Modal, Button, Form, Table, Dropdown } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
import { showSuccessToast, showErrorToast } from '../../ToastMessage'; 
import axios from 'axios';

function AdminDashboard() {
    const [showModal, setShowModal] = useState(false);
    const [adminDetails, setAdminDetails] = useState([]);
    const [booksIsActive, setBooksIsActive] = useState(true);
    const [issuedBooksIsActive, setIssuedBooksIsActive] = useState(false);
    const [activeTab, setActiveTab] = useState('books');
    const [errorMessage, setErrorMessage] = useState('');
    const [books, setBooks] = useState([]);
    const [issuedBooks, setIssuedBooks] = useState([]);
    const [selectedDepartment, setSelectedDepartment] = useState('');
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [adminName, setAdminName] = useState('');
    const navigate = useNavigate();
    
    const [currentPage, setCurrentPage] = useState(1);
    const [booksPerPage] = useState(7);

    const [newBook, setNewBook] = useState({
        book_name: '',
        book_id: '',
        author: '',
        count: 1,
        department: '',
    });

    const [newIssue, setNewIssue] = useState({
        student_id: '',
        book_id: '',
        author: '',
        department: '',
        issuedDate: '',
        returnTime: '',
        returnTimeColor: 'black',
        status: 'issued',
    });

    const handleShowModal = () => setShowModal(true);
    const handleCloseModal = () => setShowModal(false);

    const handleProfile = () => {
        navigate('/UserProfile');
    };

    const handleLogout = () => {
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

   

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await axios.get('http://localhost:8000/myapp/books/');
                setBooks(response.data);
            } catch (error) {
                console.error('Error fetching books:', error);
            }
        };
    
        const fetchIssuedBooks = async () => {
            setAdminName('Raju');
            try {
                const response = await axios.get('http://localhost:8000/myapp/issues/');
                setIssuedBooks(response.data);
            } catch (error) {
                console.error('Error fetching issued books:', error);
            }
        };
        
        fetchBooks();
        fetchIssuedBooks();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (activeTab === 'books') {
            setNewBook({ ...newBook, [name]: value });
        } else {
            setNewIssue({ ...newIssue, [name]: value });
        }
    };

    const getStatusClass = (status) => {
        switch (status) {
            case 'Issued':
                return 'normal-status';
            case 'Submitted':
                return 'blurred-status';
            case 'Not Submitted':
                return 'red-status';
            default:
                return '';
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
    const handleStatusChange = (bookId, newStatus) => {
        const updatedIssuedBooks = issuedBooks.map(issue => {
            if (issue.book_id === bookId) {
                return { ...issue, status: newStatus }; // Update the status of the specific book
            }
            return issue;
        });
    
        setIssuedBooks(updatedIssuedBooks);
        localStorage.setItem('issuedBooks', JSON.stringify(updatedIssuedBooks));
        handleStatusChange(); // Persist changes
    };
    
    

    const handleAddBook = async () => {
        const url = `http://localhost:8000/myapp/books/`;
        localStorage.setItem('books');

        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newBook),
            });

            if (response.ok) {
                const updatedBook = await response.json();
                const updatedBooks = [...books, updatedBook];

                const totalBooks = updatedBooks.length;
                const totalPages = Math.ceil(totalBooks / booksPerPage);
    
                if (totalBooks > currentPage * booksPerPage) {
                    setCurrentPage(totalPages);
                }
    
                localStorage.setItem('books', JSON.stringify(updatedBooks));
                setBooks(updatedBooks);
                resetBookForm();
                handleCloseModal();
            } else {
                console.error("Error saving book:", response.statusText);
            }
        } catch (error) {
            console.error("Network error:", error);
        }
    };

    const handleAddIssue = async () => {
        const url = `http://localhost:8000/myapp/issues/`;
        localStorage.setItem('issuedBooks');
        const { book_id, department } = newIssue;

        const bookInstance = books.find(book => book.book_id === book_id);
        if (!bookInstance) {
            console.error("The specified book ID does not match any available books.");
            showErrorToast("The specified book ID does not match any available books.");
            return;
        }

        if (bookInstance.department !== department) {
            console.error("The specified department does not match the book's department.");
            showErrorToast("The specified department does not match the book's department.");
            return;
        }

        try {
            const issuePayload = {
                student_id: newIssue.student_id,
                book_id: newIssue.book_id,
                author: newIssue.author,
                department: newIssue.department,
                issuedDate: newIssue.issuedDate,
                returnTime: newIssue.returnTime,
                status: newIssue.status,
            };

            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(issuePayload),
            });

            if (response.ok) {
                const updatedIssue = await response.json();

                const updatedIssuedBooks = [...issuedBooks, updatedIssue];
                setIssuedBooks(updatedIssuedBooks);
                localStorage.setItem('issuedBooks', JSON.stringify(updatedIssuedBooks));

                const updatedBooks = books.map(book =>
                    book.book_id === book_id
                        ? { ...book, count: book.count - 1 }
                        : book
                );
                setBooks(updatedBooks);
                localStorage.setItem('books', JSON.stringify(updatedBooks));

                resetIssueForm();
                handleCloseModal();
                setErrorMessage('');
            } else {
                const errorData = await response.json();
                console.error('Error saving issue:', errorData);
            }
        } catch (error) {
            console.error('Network error:', error);
        }
    };

    const resetBookForm = () => {
        setNewBook({
            book_name: '',
            book_id: '',
            author: '',
            count: 1,
            department: '',
        });
    };

    const resetIssueForm = () => {
        setNewIssue({
            student_id: '',
            book_id: '',
            author: '',
            department: '',
            issuedDate: '',
            returnTime: '',
            returnTimeColor: 'black',
            status: 'issued',
        });
    };
    
    useEffect(() => {
        const storedBooks = JSON.parse(localStorage.getItem('books'));
        if (storedBooks) {
            setBooks(storedBooks);
        }
    
        const storedIssuedBooks = JSON.parse(localStorage.getItem('issuedBooks'));
        if (storedIssuedBooks) {
            setIssuedBooks(storedIssuedBooks);
        }
    }, []);
    

    const filteredBooks = books.filter(
        (book) => selectedDepartment === '' || book.department.toLowerCase() === selectedDepartment.toLowerCase()
    );

    const filteredIssuedBooks = issuedBooks.filter(
        (issue) => selectedDepartment === '' || issue.department.toLowerCase() === selectedDepartment.toLowerCase()
    );
    
    const totalPages = Math.ceil(filteredBooks.length / booksPerPage);

    const indexOfLastBook = currentPage * booksPerPage;
    const indexOfFirstBook = indexOfLastBook - booksPerPage;
    const currentBooksToDisplay = filteredBooks.slice(indexOfFirstBook, indexOfLastBook);


    return (
        <div className="admin-collection-container">
            <div className="content">
                <h1 className="welcome1">

                  <span>Welcome ,</span>  <span> {adminName}</span>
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
                        <Form.Select value={selectedDepartment} onChange={(e) => setSelectedDepartment(e.target.value)} className="dropdown">
                            <option value="">All Departments</option>
                            <option>COMMON</option>
                            <option>DCME</option>
                            <option>DECE</option>
                            <option>DEEE</option>
                            <option>DME</option>
                            <option>DAU</option>
                            <option>DAA</option>
                            <option>DCE</option>
                        </Form.Select>
                        <button onClick={handleShowModal} className="add-button">
    {activeTab === 'books' ? 'Add Book' : 'Issue Book'}
</button>

                    </div>
                </div>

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
                        {currentBooksToDisplay.map((book, index) => (
                                <tr key={book.book_id}>
                                    <td>{indexOfFirstBook + index + 1}</td>
                                    <td>{book.author}</td>
                                    <td>{book.book_id}</td>
                                    <td>{book.book_name}</td>
                                    <td>{book.count}</td>
                                    <td>{book.department.toUpperCase()}</td>
                                </tr>
                            ))}
                             
                        </tbody>

                    </Table>
                ) : (
                    <Table striped bordered hover className="table">
                        <thead>
                            <tr>
                                <th>S.No</th>
                                <th>Student ID</th> {/* Changed to Student ID */}
                                <th>Book ID</th>
                                <th>Issued Date</th>
                                <th>Returned Date</th>
                                <th>Department</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
    {filteredIssuedBooks.map((issue, index) => (
        <tr key={index}
              className={getStatusClass(issue.status)}>
            <td>{index + 1}</td>
            <td>{issue.student_id}</td>
            <td>{issue.book_id}</td>
            <td>
                {issue.issued_date 
                    ? new Date(issue.issued_date).toLocaleDateString('en-GB') 
                    : "Invalid Date"}
            </td>
            <td>
                {issue.return_date 
                    ? new Date(issue.return_date).toLocaleDateString('en-GB') 
                    : "N/A"}
            </td>
            <td>{issue.department.toUpperCase()}</td>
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
                        }}>
                            Issued
                        </Dropdown.Item>
                        <Dropdown.Item onClick={() => {
                            const updatedIssues = [...issuedBooks];
                            updatedIssues[index].status = "Submitted";
                            setIssuedBooks(updatedIssues);
                        }}>
                            Submitted
                        </Dropdown.Item>
                        <Dropdown.Item onClick={() => {
                            const updatedIssues = [...issuedBooks];
                            updatedIssues[index].status = "Not Submitted";
                            setIssuedBooks(updatedIssues);
                        }}>
                            Not Submitted
                        </Dropdown.Item>
                    </Dropdown.Menu>
                </Dropdown>
            </td>
        </tr>
    ))}
</tbody>

                    </Table>
                )}

<div className="pagination-controls">
    <button
        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
        disabled={currentPage === 1}
    >
    Previous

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
   Next
    </button>
</div>


                <Modal show={showModal} onHide={handleCloseModal}>
                    <Modal.Header closeButton>
                        <Modal.Title>{activeTab === 'books' ? 'Add Book' : 'Issue Book'}</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <Form>
                            {activeTab === 'books' ? (
                                <>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Book Name</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="book_name"
                                            value={newBook.book_name}
                                            onChange={handleInputChange}
                                            placeholder="Enter book name"
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Book ID</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="book_id"
                                            value={newBook.book_id}
                                            onChange={handleInputChange}
                                            placeholder="Enter book ID"
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Author</Form.Label>
                                        <Form.Control
                                            type="text"
                                            name="author"
                                            value={newBook.author}
                                            onChange={handleInputChange}
                                            placeholder="Enter author name"
                                        />
                                    </Form.Group>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Count</Form.Label>
                                        <Form.Control
                                            type="number"
                                            name="count"
                                            value={newBook.count}
                                            onChange={handleInputChange}
                                            placeholder="Enter book count"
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
                                    <option >COMMON</option>
                                    <option>DCME</option>
                                    <option>DECE</option>
                                    <option>DEEE</option>
                                    <option>DME</option>
                                    <option>DAU</option>
                                    <option>DAA</option>
                                    <option>DCE</option>
                                </Form.Select>
                            </Form.Group>
                                </>
                            ) : (
                                <>
                                   <Form.Group className="mb-3">
            <Form.Label>Student ID</Form.Label>
            <Form.Control
                type="text"
                name="student_id"
                value={newIssue.student_id}
                onChange={handleInputChange}
                placeholder="Enter student ID"
            />
        </Form.Group>

        <Form.Group className="mb-3">
            <Form.Label>Book ID</Form.Label>
            <Form.Control
                type="text"
                name="book_id" // Ensure it matches the state key
                value={newIssue.book_id}
                onChange={handleInputChange}
                placeholder="Enter book ID"
            />
        </Form.Group>

        <Form.Group className="mb-3">
            <Form.Label>Issued Date</Form.Label>
            <Form.Control
                type="datetime-local"
                name="issuedDate"
                value={newIssue.issuedDate}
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
                <option>COMMON</option>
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
                                </>
                            )}
                        </Form>
                    </Modal.Body>
                    <Modal.Footer>
                        <Button variant="secondary" onClick={handleCloseModal}>
                            Close
                        </Button>
                        <Button variant="primary" onClick={activeTab === 'books' ? handleAddBook : handleAddIssue}>
                            {activeTab === 'books' ? 'Add Book' : 'Issue Book'}
                        </Button>
                    </Modal.Footer>
                </Modal>
            </div>
        </div>
    );
}

export default AdminDashboard;