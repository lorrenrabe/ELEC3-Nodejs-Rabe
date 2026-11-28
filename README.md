# ELEC 3 - Node.js Individual Assignment

**Student:** Lorren D. Rabe  
**Section:** IV-BSIT A  
**Course:** ELEC 3 - Node.js Programming

## Set 1 Activities

### N1 - Project Setup and Package Management

Initialized the Node.js project using npm, installed dependencies, configured the start script, and tested the application.

**How to Run:**

```bash
cd set1/n1-setup
npm install
npm start
```

**Screenshots:**

![N1 Package Configuration](set1/n1-setup/screenshots/n1_package.png)
![N1 Node Version](set1/n1-setup/screenshots/n1_version.png)
![N1 Application Start](set1/n1-setup/screenshots/n1_start.png)

### N2 - Modular Calculator

Implemented addition, subtraction, multiplication, division, and average using separate modules, including error handling.

**How to Run:**

```bash
cd set1/n2-calculator
node index.js add 50 30
```

**Screenshots:**

![N2 Addition](set1/n2-calculator/screenshots/n2_add.png)
![N2 Subtraction](set1/n2-calculator/screenshots/n2_subtract.png)
![N2 Multiplication](set1/n2-calculator/screenshots/n2_multiply.png)
![N2 Division](set1/n2-calculator/screenshots/n2_divide.png)
![N2 Average](set1/n2-calculator/screenshots/n2_average.png)
![N2 Division by Zero Error](set1/n2-calculator/screenshots/n2_error_divide_zero.png)
![N2 Unknown Operation Error](set1/n2-calculator/screenshots/n2_error_unknown_operation.png)

### N3 - File Manager

Implemented file creation, reading, updating, deleting, and listing, including error handling for missing files.

**How to Run:**

```bash
cd set1/n3-file-manager
node index.js
```

**Screenshots:**

![N3 Create File](set1/n3-file-manager/screenshots/n3_create.png)
![N3 Read File](set1/n3-file-manager/screenshots/n3_read.png)
![N3 Update File](set1/n3-file-manager/screenshots/n3_update.png)
![N3 Verify Update](set1/n3-file-manager/screenshots/n3_update_verify.png)
![N3 Delete File](set1/n3-file-manager/screenshots/n3_delete.png)
![N3 List Files](set1/n3-file-manager/screenshots/n3_list.png)
![N3 List After Delete](set1/n3-file-manager/screenshots/n3_list_after_delete.png)
![N3 Missing File Read Error](set1/n3-file-manager/screenshots/n3_error_read_missing.png)
![N3 Missing File Delete Error](set1/n3-file-manager/screenshots/n3_error_delete_missing.png)

## Technologies Used

- Node.js
- npm
- JavaScript
- Git and GitHub

## Git Information

- Working branch: `set-1`
- `node_modules/` is excluded through `.gitignore`.
