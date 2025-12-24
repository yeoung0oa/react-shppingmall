import React, {useEffect, useState} from 'react'
import { useParams } from 'react-router-dom'
import {Container, Row, Col} from 'react-bootstrap';
import './ProductDetail.css'

const ProductDetail = () => {
  let {id} = useParams();
  const [product, setProduct] = useState(null);

  const getProductDetail = async () => {
    let url = `https://my-json-server.typicode.com/yeoung0oa/react-shppingmall/products/${id}`;
    let response = await fetch(url);
    let data = await response.json();
    setProduct(data);
    console.log(data);
  };

  useEffect(()=>{
    getProductDetail();
  },[]);

  return (
    <Container className='detail-container'>
      <Row>
        {/* 왼쪽: 상품 이미지 */}
        <Col md={6} className='detail-img-area'>
          <img src={product?.img} className='detail-img' alt="" />
        </Col>
        {/* 오른쪽: 상품 정보 */}
        <Col md={6} className='detail-info-area'>
          <div className='detail-title'>{product?.title}</div>
          <div className='detail-price'>{product?.price}</div>
          <div className='detail-choice'>
            {product?.choice ? "Premium Selection" : "Conscious choice"}
          </div>
          {/* 사이즈 선택 */}
          <select className='detail-size-select'>
            <option>사이즈 선택</option>
            {product?.size?.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          {/* 추가 버튼 */}
          <button className='detail-add-btn'>추가</button>
        </Col>
      </Row>
    </Container>
  )
};

export default ProductDetail
