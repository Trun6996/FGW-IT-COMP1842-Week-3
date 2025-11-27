// <-- Task 9 Challenge -->      Nguyen Thanh Trung - GCS230397
app.component('product-details', {
  props: {
    details: {
      type: Array,
      required: true
    }
  },
  template: `
    <ul>
      <p>Our Socks Details:</p>
      <li v-for="detail in details" :key="detail">{{ detail }}</li>
    </ul>
  `
})
