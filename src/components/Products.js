import React, { useEffect, useState } from "react";
import axios from "axios";
import DataTable from "react-data-table-component";
import "./Products.css";

function Products() {
  const [data, setData] = useState([]);
  const [name, setName] = useState("");
  
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [sku, setSku] = useState("");
  const [quantity,setQuantity]=useState("");
  const [editingId, setEditingId] = useState(null); 

  
  const fetchData = () => {
    axios
      .get("http://localhost:5000/products/getall")
      .then((res) => setData(res.data.Doc))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchData();
  }, []);

  
  const formSubmit = (e) => {
    e.preventDefault();

    const product = { name, price, description, sku , quantity };

    if (editingId) {
      
      axios
        .post("http://localhost:5000/products/update", { id: editingId, ...product })
        .then(() => {
          fetchData();
          resetForm();
        })
        .catch((err) => console.error(err));
    } else {
     
      axios
        .post("http://localhost:5000/products/create", product)
        .then(() => {
          fetchData();
          resetForm();
        })
        .catch((err) => console.error(err));
    }
  };

  
  const removeItem = (id) => {
    axios
      .post("http://localhost:5000/products/remove", { id })
      .then(() => fetchData())
      .catch((err) => console.error(err));
  };

  
  const handleEdit = (item) => {
    setEditingId(item._id);
    setName(item.name);
    setPrice(item.price);
    setDescription(item.description);
    setQuantity(item.quantity);
    setSku(item.sku);
  };

  const resetForm = () => {
    setEditingId(null);
    setName("");
    setPrice("");
    setDescription("");
    setQuantity("");
    setSku("");
  };

  const columns = [
    { name: "ID", selector: (row) => row._id, sortable: true },
    { name: "NAME", selector: (row) => row.name },
    { name: "PRICE", selector: (row) => row.price },
    { name: "DESCRIPTION", selector: (row) => row.description },
    { name: "QUANTITY", selector: (row) => row.quantity },
    { name: "Sku", selector: (row) => row.sku },
    
    {
      name: "REMOVE",
      cell: (row) => (
        <button onClick={() => removeItem(row._id)} className="btn remove">
          Remove
        </button>
      ),
    },
    {
      name: "EDIT",
      cell: (row) => (
        <button onClick={() => handleEdit(row)} className="btn update">
          Edit
        </button>
      ),
    },
  ];

  return (
    <div className="products-page">
      <h2>{editingId ? "Update Product" : "Add Product"}</h2>
      <form onSubmit={formSubmit} className="product-form">
        <input
          type="text"
          placeholder="Enter product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        
        <input
          type="number"
          placeholder="Enter price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Enter quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Enter sku id"
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          required
        />
        <button type="submit" className="btn add">
          {editingId ? "Update Product" : "Add Product"}
        </button>
        {editingId && (
          <button type="button" className="btn cancel" onClick={resetForm}>
            Cancel
          </button>
        )}
      </form>

     
      <DataTable columns={columns} data={data} pagination />
    </div>
  );
}

export default Products;
