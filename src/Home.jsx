import Galaxy from './components/Galaxy';

const fullScreenStyle = {
    width: '100vw',         // املأ 100% من عرض الشاشة
    height: '100vh',        // املأ 100% من ارتفاع الشاشة
    position: 'fixed',      // ثبت المربع في الخلفية
    top: 0,
    left: 0,
    zIndex: -1,             // ضعه في الخلفية
    overflow: 'hidden',     // لمنع ظهور شريط التمرير
    backgroundColor: '#000000', // خلفية سوداء
};

export default function Home() {
    return (
        <div style={fullScreenStyle}>
            <Galaxy 
                mouseInteraction={false}  
                mouseRepulsion={false}    

                density={1.2}            
                glowIntensity={0.2}       
                speed={0.5}              
                starColor="#ffffff"         
                backgroundColor="#000000" 
            />
        </div>
    );
}

