const express = require('express')
const app = express()

const PORT = 3040

app.use(express.json())

const products = []
let productId = 1

// Post API
app.post('/api/products', (req, res) => {
  const {name, brand, category, price, quantity, colour, storage, rating, inStock} = req.body

  if (!name) {
    return res.status(400).json({error: "Name of the product is required"})
  }else if (typeof price !== "number" || typeof quantity !== "number") {
    return res.status(400).json({error: "Price and quantity must be numbers"})
  }else if (inStock !== undefined && typeof inStock !== "boolean") {
    return res.status(400).json({error: "The inStock value must be a boolean"})
  }

  const newProduct = {id: productId++, name, brand, category, price, quantity, colour, storage, rating, inStock}

  products.push(newProduct)
  res.status(201).json(newProduct)
})

// Get API by id
app.get('/api/products/:id', (req, res) => {
  const id = Number(req.params.id)
  const product = products.find((item) => item.id === id)

  if (!product) {
    return res.status(404).json({error: "Product not found"})
  }else {
    res.json(product)
  }
})

// Get API
app.get('/api/products', (req, res) => {
  res.json(products)
})

// Put API
app.put('/api/products/:id', (req, res) => {
  const id = Number(req.params.id)
  const product = products.find((item) => item.id === id)

  if (!product) {
    return res.status(404).json({error: "Product not found"})
  }

  Object.assign(product, req.body, {id: product.id})
  res.json(product)
})

// Delete API
app.delete('/api/products/:id', (req, res) => {
  const id = Number(req.params.id)
  const index = products.findIndex((item) => item.id === id)

  if (index === -1) {
    return res.status(404).json({error: "Product not found"})
  }

  products.splice(index, 1)
  res.json({message: "Product deleted"})
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})