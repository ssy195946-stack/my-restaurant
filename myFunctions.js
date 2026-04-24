$(document).ready(function(){
    //  إظهار التفاصيل 
    $('.toggle-details').change(function(){
        if($(this).is(":checked")) {
            $(this).closest('tr').next('.details-row').show();
        } else {
            $(this).closest('tr').next('.details-row').hide();
        }
    });

    $('#nextBtn').click(function(){
        $('#orderForm').show();
    });

    $('#submitBtn').click(function(){
        let bank = $('#bankNum').val();
        
        // التحقق
        if(!/^[0][0-9]{5}$/.test(bank)) {
            alert("خطأ: رقم الحساب المصرفي إجباري ويجب أن يتكون من 6 خانات ويبدأ ب 0.");
            return;
        }
        
        // الحسابات
        let total = 0;
        $('.select-meal:checked').each(function(){ total += parseInt($(this).data('price')); });
        
        let tax = total * 0.10;
        let net = total - tax;
        
        alert(`تم الطلب بنجاح!\nالمجموع: ${total}\nالضريبة: ${tax}\nالصافي: ${net}`);
    });
});