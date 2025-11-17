
import React from 'react'
import { ScrollView, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native'

const explore = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>โทรศัพท์มือถือและอุปกรณ์เสริมทั้งหมด</Text>
        <Text style={styles.subtitle}>All mobile phones and accessories</Text>
      </View>

      <View style={styles.menuContainer}>
        {/* Galaxy A17 */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/A17 5G .png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน Samsung Galaxy A17 (8+128GB) Blue (5G) </Text>
            <Text style={styles.itemDescription}>Galaxy A17 5G    สมาร์ทโฟนรุ่นใหม่มาพร้อมหน้าจอ Super AMOLED ความละเอียด Full HD+ ให้สีสันสดใส  มาพร้อมกล้องหลัง 3 ตัวและระบบกันสั่น OIS ช่วยให้ถ่ายภาพและวิดีโอได้นิ่งขึ้น แบตเตอรี่ขนาดใหญ่</Text>
            <Text style={styles.itemDescription}>ขนาดหน้าจอ 6.70 นิ้ว กล้องหลัง 50MP กล้องหน้า 13MP แบตเตอรี่ 5,000 mAh ชาร์จเร็ว 25W</Text>
            <Text style={styles.itemPrice}>฿6,999</Text>
          </View>
        </TouchableOpacity>

        {/* OPPO A5 */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/OPPO A5 .png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน OPPO A5 (6+128GB) Mist White (5G)  </Text>
            <Text style={styles.itemDescription}>OPPO A5 สมาร์ทโฟนคุ้มค่าในราคาที่ใช่ ถ่ายภาพสวยด้วย กล้องคู่ AI แบตเตอรี่ความจุสูง ใช้งานได้ยาวนานตลอดวัน เพลิดเพลินกับความบันเทิงเต็มรูปแบบบน จอใหญ่ดีไซน์ทันสมัย</Text>
            <Text style={styles.itemDescription}>ขนาดหน้าจอ 6.67 นิ้ว กล้องหลังคมชัด 50MP แบตเตอรี่ 6000 mAh</Text>
            <Text style={styles.itemPrice}>฿5,999</Text>
          </View>
        </TouchableOpacity>

        {/* vivo V60 Lite 5G */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/vivo V60 Lite 5G.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน vivo V60 Lite (12+256GB) Pop Pink (5G)  </Text>
            <Text style={styles.itemDescription}>vivo V60 Lite 5G สมาร์ทโฟนตัวเครื่องเพรียวบาง มาพร้อมหน้าจอ AMOLED ความสว่าง 1000 นิต   ชิป Dimensity 7360 Turbo รุ่นใหม่ กันน้ำกันฝุ่น IP65 แบตเตอรี่ยาวนานใช้ได้ทั้งวัน</Text>
            <Text style={styles.itemDescription}>ขนาดหน้าจอ 6.77 นิ้ว กล้องหลัก Sony 50 ล้านพิกเซล แบตเตอรี่ 6,500 mAh ชาร์จเร็ว 90W</Text>
            <Text style={styles.itemPrice}> ฿11,999</Text>
          </View>
        </TouchableOpacity>

        {/* ZTE Nubia Air */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/Nubia Air.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน ZTE Nubia Air (8+256GB) Black (5G) </Text>
            <Text style={styles.itemDescription}>Nubia Air สมาร์ทโฟนบางเฉียบพียง 5.9 มม. น้ำหนักเบา หน้าจอใหญ่เต็มพลังด้วยชิป 5G ทรงพลัง เร็วแรง มาพร้อมการประมวลผล AI ที่ชาญฉลาด มาพร้อมค่าป้องกันน้ำและกันฝุ่นกล้อง 3 ตัว พร้อม AI triple Camera, Dynamic Image ภาพเคลื่อนไหวคมชัดสมจริง</Text>
            <Text style={styles.itemDescription}>หน้าจอใหญ่ 6.80 inchแบต 5,000 mAh ชาร์จเร็ว 33Wกล้องหลัง 50MP กล้องหน้า 20MP</Text>
            <Text style={styles.itemPrice}>฿6,799</Text>
          </View>
        </TouchableOpacity>

        {/* Galaxy S24 ULTRA 5G */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/Galaxy S24 ULTRA 5G.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน Samsung Galaxy S24 ULTRA (12+256GB) BLACK (5G)  </Text>
            <Text style={styles.itemDescription}>Galaxy S24 Ultra  สมาร์ทโฟนที่มาพร้อมกล้องที่ดีสุดใน Galaxy และปากกา S Pen ที่เป็นมากกว่าปากกา เปรียบเสมือนผู้ช่วยส่วนตัว ใช้สั่งถ่ายรูป เปลี่ยนสไลด์ แปลภาษา แต่งรูป เล่นเกม และอีกมากมาย พร้อมด้วยกล้องคุณภาพสูง ถ่ายภาพสวย คมชัด เก็บครบทุกรายละเอียด</Text>
            <Text style={styles.itemDescription}>ขนาดหน้าจอ 6.8 นิ้ว   แบตเตอรี่ 5,000 mAh ชิป Snapdragon 8 Gen 3 แรงสุดใน Galaxy มาพร้อมปากกา S Pen </Text>
            <Text style={styles.itemPrice}>฿42,900</Text>
          </View>
        </TouchableOpacity>

        {/* Galaxy A07 */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/Galaxy A07 .png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน Samsung Galaxy A07 (4+128GB) Black  </Text>
            <Text style={styles.itemDescription}>Galaxy A07 ทั้งจอใหญ่ลื่นตา กล้องคม แบตอึด ชิปแรง แถมยังกันน้ำกันฝุ่น IP54 ได้อีก ใช้งานลื่นไหล อัปเดตยาว 6 ปีไม่ต้องกลัวตกเทรนด์ ใครหามือถือไว้เล่น ถ่าย ทำงาน หรือดูหนังเครื่องเดียวจบ</Text>
            <Text style={styles.itemDescription}>ขนาดหน้าจอ 6.70 นิ้ว กล้องหลักคมชัด 50 ล้านพิกเซล แบตเตอรี่ 5,000 mAh ชาร์จเร็ว 25W</Text>
            <Text style={styles.itemPrice}> ฿3,999</Text>
          </View>
        </TouchableOpacity>

        {/* Samsung Galaxy S25 FE */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/Galaxy S25 FE.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}> สมาร์ทโฟน Samsung Galaxy S25 FE (8+256GB) Black (5G)  </Text>
            <Text style={styles.itemDescription}>Galaxy S25 FE  สมาร์ทโฟนดีไซน์หรูไม่แพ้เรือธง กล้องสวยทั้งกลางวันและกลางคืน เล่นเกมลื่น ชิปแรง แบตอึดใช้งานได้ทั้งวัน พร้อมโหมดถ่ายภาพอัจฉริยะและ AI ปรับภาพให้สวยเหมือนมืออาชีพ</Text>
            <Text style={styles.itemDescription}>หน้าจอ 6.70 inch แบตเตอรี่ 4,900 mAh ชาร์จเร็ว 45W กล้องหลัง 50MP กล้องหน้า 12MP</Text>
            <Text style={styles.itemPrice}>฿25,900 </Text>
          </View>
        </TouchableOpacity>

        {/* Samsung Galaxy Z Flip7 */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/Galaxy Z Flip7.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน Samsung Galaxy Z Flip7 (12+256GB) Coral (5G)  </Text>
            <Text style={styles.itemDescription}>Galaxy Z Flip7 สัมผัสดีไซน์กะทัดรัด พกง่าย ชิปเซ็ตใหม่ล่าสุด กล้องคมชัดทุกมิติ แบตอึด พร้อมค้นพบสีสันและนวัตกรรมสมาร์ทโฟนพับได้แห่งอนาคต</Text>
            <Text style={styles.itemDescription}>ขนาดหน้าจอ   inner screen 6.9 inch / outer screen 4.1 inch กล้องหลัก  50MP กล้องหน้า 10MP แบตเตอรี่   4,300 mAh</Text>
            <Text style={styles.itemPrice}>฿40,900 </Text>
          </View>
        </TouchableOpacity>

        {/* Galaxy Z Fold7*/}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/Galaxy Z Fold7.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}> สมาร์ทโฟน Samsung Galaxy Z Fold7 (12+256GB) Jet Black (5G)  </Text>
            <Text style={styles.itemDescription}>Galaxy Z Fold7 สมาร์ทโฟนจอพับสุดล้ำ ออกแบบใหม่ เป็น Fold ที่บางและเบาที่สุดกล้องเรือธงความละเอียดสูง พร้อม AI ProVisual Engine ปรับสีและรายละเอียดอัตโนมัติ แบตเตอรี่ทรงพลัง รองรับชาร์จเร็ว </Text>
            <Text style={styles.itemDescription}>แบตเตอรี่ 4,400 mAh กล้องหลัง200MP กล้องหน้า 10MP Snapdragon 8 Elite</Text>
            <Text style={styles.itemPrice}>฿67,900 </Text>
          </View>
        </TouchableOpacity>

        {/* Galaxy S25 Ultra */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/Galaxy S25 Ultra.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน Samsung Galaxy S25 Ultra (12+512GB) Titanium Black (5G)  </Text>
            <Text style={styles.itemDescription}>Galaxy S25 Ultra มาพร้อมปากกา S Pen ที่เป็นมากกว่าปากกา เปรียบเสมือนผู้ช่วยส่วนตัว ใช้สั่งถ่ายรูป เปลี่ยนสไลด์ แปลภาษา แต่งรูป เล่นเกม พร้อมด้วยกล้องคุณภาพสูง ถ่ายภาพสวย คมชัด เก็บครบทุกรายละเอียด</Text>
            <Text style={styles.itemDescription}>ขนาดหน้าจอ 6.9 นิ้ว& แบตเตอรี่ 5,000 mAh ชาร์จเร็ว 45W กล้องหลัก 200MP กล้องหน้า 12MP พร้อมปากกา S Pen</Text>
            <Text style={styles.itemPrice}>฿52,900</Text>
          </View>
        </TouchableOpacity>

        
        {/* Xiaomi 15T Pro */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/Xiaomi 15T Pro.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน Xiaomi 15T Pro (12+1TB) Black (5G)  </Text>
            <Text style={styles.itemDescription}>Xiaomi 15T Pro 5G  สมาร์ทโฟนเรือธงกล้อง Leica  เก็บทุกโมเมนต์ได้อย่างมืออาชีพ วิดีโอไหลลื่น หน้าจอ AMOLED 4K พร้อมแบตเตอรี่ ขนาดใหญ่ ใช้งานได้ยาวนาน</Text>
            <Text style={styles.itemDescription}>ขนาดหน้าจอ 6.83 นิ้ว แบตเตอรี่ 5,500 mAh  ชาร์จไว 90W กล้องหลัก 50MP กล้องหน้า 32MP</Text>
            <Text style={styles.itemPrice}>฿24,990</Text>
          </View>
        </TouchableOpacity>

        {/* Xiaomi 15T */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/Xiaomi 15T.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน Xiaomi 15T (12+512GB) Rose Gold (5G)  </Text>
            <Text style={styles.itemDescription}>Xiaomi 15T 5G สมาร์ทโฟนเรือธงกล้อง Leica สุดล้ำเก็บทุกโมเมนต์ได้อย่างมืออาชีพ ทั้งภาพบุคคลคมชัดและวิดีโอไหลลื่นระดับ 4K พร้อมแบตเตอรี่ ขนาดใหญ่ ที่ใช้งานได้ยาวนานทั้งวัน</Text>
            <Text style={styles.itemDescription}>ขนาดหน้าจอ 6.83 นิ้ว แบตเตอรี่ 5,500 mAh ชาร์จเร็ว 67W กล้องหลัก 50MP กล้องหน้า 32MP</Text>
            <Text style={styles.itemPrice}> ฿17,990</Text>
          </View>
        </TouchableOpacity>

        {/* Huawei Pura 80 Pro.png */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/Huawei Pura 80 Pro.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน Huawei Pura 80 Pro (12+512GB) Red (HMS)  </Text>
            <Text style={styles.itemDescription}>Huawei Pura 80 Pro   ราคาดีที่สุด สัมผัสประสบการณ์กล้องเทพ ดีไซน์หรูหรา แบตอึด ใช้งานลื่นไหล คุ้มค่าทุกบาท   นิยามใหม่ของนวัตกรรมสมาร์ทโฟน ถ่ายภาพเหนือระดับ ประสิทธิภาพไร้ขีดจำกัด   ที่สุดของเทคโนโลยีล้ำสมัย ผสานดีไซน์อันเป็นเอกลักษณ์ และประสิทธิภาพการถ่ายภาพที่ไร้คู่แข่ง</Text>
            <Text style={styles.itemDescription}>หน้าจอขนาด   6.80 inch แบตเตอรี่   5170 mAh กล้องหลักคมชัด  50MP  </Text>
            <Text style={styles.itemPrice}>฿38,990</Text>
          </View>
        </TouchableOpacity>

        {/* Huawei Pura 80 Ultra */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/Huawei Pura 80 Ultra.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน Huawei Pura 80 Ultra (16+512GB) Prestige Gold (HMS)  </Text>
            <Text style={styles.itemDescription}>Huawei Pura 80 Ultra นิยามใหม่ของสมาร์ทโฟนระดับ   ผสานดีไซน์ล้ำสมัย และขีดสุดของเทคโนโลยีการถ่ายภาพ ชูจุดเด่นด้วยกล้องที่ปฏิวัติวงการ   สัมผัสความคมชัดเหนือระดับ เก็บทุกรายละเอียดแม้ในที่แสงน้อย ด้วยเทคโนโลยีกล้องล่าสุดจาก Huawei ถ่ายภาพพอร์ตเทรตสวยงามเป็นธรรมชาติ ภาพทิวทัศน์กว้างไกลสุดตา</Text>
            <Text style={styles.itemDescription}>หน้าจอขนาด   6.80 inch แบตเตอรี่   5170 mAh กล้องหลักคมชัด    50   ล้านพิกเซล</Text>
            <Text style={styles.itemPrice}>฿49,990</Text>
          </View>
        </TouchableOpacity>

        {/* vivo X200 FE.png */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/vivo X200 FE.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน vivo X200 FE (12+512GB) Blue Breeze (5G)</Text>
            <Text style={styles.itemDescription}>X200 FE  รวมดีไซน์สุดเท่เข้ากับสเปคแรงระดับแฟลกชิป หน้าจอ AMOLED ขนาดใหญ่ คมชัด สีสันสดใส รีเฟรชสูง เล่นเกม ดูหนัง หรือไลฟ์สตรีมได้ลื่นไหล</Text>
            <Text style={styles.itemDescription}>ขนาดหน้าจอ   6.31 นิ้ว แบตเตอรี่   6500 mAh ชาร์จเร็ว 90W กล้องหน้าและหลังคมชัด 50MP</Text>
            <Text style={styles.itemPrice}>฿24,999 </Text>
          </View>
        </TouchableOpacity>

        {/* iQOO Z10 */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/iQOO Z10.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน iQOO Z10 (8+256GB) Tech Silver (5G)  </Text>
            <Text style={styles.itemDescription}>iQOO Z10 รองรับ 5G มาพร้อมแบตเตอรี่มหึมา   ไม่ใช่แค่อึด แต่ยังแรง! ด้วยชิปเซ็ตทรงพลังและการจัดการความร้อนที่ยอดเยี่ยม ให้คุณเล่นเกมลื่นไหลไม่มีสะดุด มาพร้อมหน้าจอแสดงผลสุดคมชัด สีสันสดใส เต็มอิ่มทุกคอนเทนต์ และกล้อง AI ที่เก็บทุกรายละเอียด ถ่ายภาพสวยคมชัดแม้แสงน้อย</Text>
            <Text style={styles.itemDescription}>หน้าจอขนาด   6.77 นิ้ว แบตเตอรี่ขนาด   7300 mAh มาพร้อมกล้องหลัง  คมชัด   50MP</Text>
            <Text style={styles.itemPrice}>฿10,490</Text>
          </View>
        </TouchableOpacity>

        {/* OPPO Reno14 Pro 5G */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/OPPO Reno14 Pro 5G.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน OPPO Reno14 Pro (12+512GB) Titanium Gray (5G)  </Text>
            <Text style={styles.itemDescription}>OPPO Reno14 Pro 5Gสมาร์ทโฟนถ่ายพอร์ตเทรตสุดชิคด้วย AI แฟลช AI แก้ไขภาพ พร้อมชิป MediaTek Dimensity 8450 เล่นมือถือได้อย่างลื่นไหลอย่างไม่จำกัด พร้อมรองรับมาตรฐานกันน้ำและฝุ่นถึง IP66 IP68 IP69</Text>
            <Text style={styles.itemDescription}>ขนาดหน้าจอ 6.83 นิ้ว แบตเตอรี่ 6200 mAh กล้องหน้าและหลังคมชัดถึง 50MP</Text>
            <Text style={styles.itemPrice}>฿24,999 </Text>
          </View>
        </TouchableOpacity>

        {/* OPPO Reno14F */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/OPPO Reno14F.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน OPPO Reno14F (12+256GB) Luminous Green (5G)  </Text>
            <Text style={styles.itemDescription}>OPPO Reno14F 5G  ถ่ายพอร์ตเทรตสุดชิคด้วย AI แฟลช AI แก้ไขภาพ  มาพร้อมดีไซน์ที่ดูทันสมัยและเป็นเอกลักษณ์   ลื่นไหล   เล่นเกม และทำงานมัลติทาสก์ได้อย่างราบรื่น มีฟีเจอร์ AI ที่ช่วยปรับปรุงคุณภาพของภาพถ่าย</Text>
            <Text style={styles.itemDescription}>ขนาดหน้าจอ 6.57 นิ้ว แบตเตอรี่ 6,000 mAh มาพร้อมกล้องความคมชัดสูงถึง 50MP</Text>
            <Text style={styles.itemPrice}>฿11,999</Text>
          </View>
        </TouchableOpacity>

        {/* iQOO Neo 10 */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/iQOO Neo 10.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน iQOO Neo 10 (12+256GB) Cosmic Black (5G)  </Text>
            <Text style={styles.itemDescription}>QOO Neo 10   รองรับ   5G   แรงเร็วเต็มสปีด ดีไซน์สุดเท่ น่ารักก็ได้ เท่ก็โดน   มาพร้อมขุมพลังสุดแรง เล่นเกมลื่น ทำงานไว กล้องสวยสะกดใจ   ให้คุณเชื่อมต่อแบบไม่มีสะดุด ไม่ว่าจะใช้เรียน ทำงาน หรือเล่นเกม ก็เอาอยู่ครบจบในเครื่องเดียว</Text>
            <Text style={styles.itemDescription}>ขนาดหน้าจอ 6.78 นิ้ว แบตเตอรี่ 7,000 mAh มาพร้อมกล้องหลัง 50MP</Text>
            <Text style={styles.itemPrice}>฿15,900 </Text>
          </View>
        </TouchableOpacity>

        {/* CMF Phone 2 Pro */}
        <TouchableOpacity style={styles.menuCard}>
          <View style={styles.iconContainer}>
            <Image
                style={styles.icon}
                source={require('../../assets/images/CMF Phone 2 Pro.png')} 
            />
          </View>
          <View style={styles.infoContainer}>
            <Text style={styles.itemName}>สมาร์ทโฟน CMF 2 Pro (8+128GB) Orange (5G)  </Text>
            <Text style={styles.itemDescription}>CMF Phone 2 Pro มาพร้อมระบบกล้อง 3 ตัวสุดล้ำ ให้คุณเก็บภาพได้ครบทุกรายละเอียด ตั้งแต่ภาพมุมกว้าง 0.6x ไปจนถึงซูมใกล้ 20x สีสันสดใส คมชัดทุกสถานการณ์   ขับเคลื่อนด้วยชิป MediaTek Dimensity 7300 Pro ใหม่ล่าสุด เร็ว แรง และทรงประสิทธิภาพยิ่งขึ้น ทั้งการแก้ไขภาพ การเล่นเกม หรือการทำงานทั่วไปก็ลื่นไหลไม่มีสะดุด</Text>
            <Text style={styles.itemDescription}>หน้าจอขนาด 6.77 inch แบตเตอรี่ขนาด 5000 mAh กล้องหลังคมชัดถึง 50MP</Text>
            <Text style={styles.itemPrice}>฿7,999</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

export default explore

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#d35e5eff',
    padding: 30,
    paddingTop: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 18,
    color: '#e8d5c4',
  },
  menuContainer: {
    padding: 15,
  },
  menuCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  iconContainer: {
    width: 50,
    height: 50,
    backgroundColor: '#f0e6dc',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  icon: {
    width: 50,    
    height: 50,   
    resizeMode: 'contain',
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  itemName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  itemDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  itemPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6F4E37',
  },
})