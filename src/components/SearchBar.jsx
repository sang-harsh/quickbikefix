import React, { useState } from 'react'
import './SearchBar.css'
import SearchResults from './SearchResults'
import oilData from '../data/oils.json'

export default function SearchBar() {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [showResults, setShowResults] = useState(false)
  const handleSearch = (e) => {
    e.preventDefault()

    if (!searchQuery.trim()) {
      setShowResults(false)
      return
    }

    const query = searchQuery.toLowerCase()
    const results = oilData.products.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.brand.toLowerCase().includes(query) ||
      product.type.toLowerCase().includes(query) ||
      product.viscosity.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    )

    setSearchResults(results)
    setShowResults(true)
  }

  const handleCloseResults = () => {
    setShowResults(false)
  }

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value)
  }

  return (
    <>
      <form className="search-bar" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for oil brands, types..."
          value={searchQuery}
          onChange={handleInputChange}
          className="search-input"
        />
        <button type="submit" className="search-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
        </button>
      </form>
      
      {showResults && (
        <SearchResults 
          results={searchResults} 
          query={searchQuery}
          onClose={handleCloseResults}
        />
      )}
    </>
  )
}
