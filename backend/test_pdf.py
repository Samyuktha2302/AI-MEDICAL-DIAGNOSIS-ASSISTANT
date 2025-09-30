#!/usr/bin/env python3
"""
Test PDF processing to debug the issue
"""

import fitz  # PyMuPDF
import PyPDF2
import io
import os

def test_pdf_processing():
    """Test PDF processing methods"""
    
    # Check if report.pdf exists
    pdf_path = "uploads/report.pdf"
    if not os.path.exists(pdf_path):
        print(f"❌ PDF file not found at {pdf_path}")
        return
    
    print(f"✅ Found PDF file: {pdf_path}")
    
    # Read the PDF file
    with open(pdf_path, 'rb') as f:
        content = f.read()
    
    print(f"📄 PDF file size: {len(content)} bytes")
    
    # Test PyMuPDF extraction
    print("\n🔍 Testing PyMuPDF extraction...")
    try:
        pdf_document = fitz.open(stream=content, filetype="pdf")
        print(f"📊 PDF pages: {pdf_document.page_count}")
        
        file_text = ""
        for page_num in range(pdf_document.page_count):
            page = pdf_document[page_num]
            text = page.get_text()
            file_text += text + "\n"
            print(f"📄 Page {page_num + 1}: {len(text)} characters")
            print(f"   First 200 chars: {text[:200]}")
            
            # Check for images
            image_list = page.get_images()
            print(f"🖼️  Images on page {page_num + 1}: {len(image_list)}")
        
        pdf_document.close()
        print(f"✅ PyMuPDF total text: {len(file_text)} characters")
        print(f"📝 Sample text: {file_text[:500]}")
        
    except Exception as e:
        print(f"❌ PyMuPDF error: {e}")
    
    # Test PyPDF2 extraction
    print("\n🔍 Testing PyPDF2 extraction...")
    try:
        pdf_reader = PyPDF2.PdfReader(io.BytesIO(content))
        print(f"📊 PDF pages: {len(pdf_reader.pages)}")
        
        file_text = ""
        for i, page in enumerate(pdf_reader.pages):
            text = page.extract_text()
            file_text += text + "\n"
            print(f"📄 Page {i + 1}: {len(text)} characters")
            print(f"   First 200 chars: {text[:200]}")
        
        print(f"✅ PyPDF2 total text: {len(file_text)} characters")
        print(f"📝 Sample text: {file_text[:500]}")
        
    except Exception as e:
        print(f"❌ PyPDF2 error: {e}")

if __name__ == "__main__":
    test_pdf_processing()
