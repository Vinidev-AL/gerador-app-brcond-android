//Funções que executam em todas as páginas
function report_error(msg, url, lno)
{
	if (window.frames['FrameRegistraErro'] != undefined)
	{
		if (window.frames['FrameRegistraErro'].document.form1 =! undefined)
		{
			window.frames['FrameRegistraErro'].document.writeln('<form name="form1" method="post" enctype="multipart/form-data" action="erro_js.cfm">');
			window.frames['FrameRegistraErro'].document.writeln('<input type="Hidden" name="msg" value=""> ');
			window.frames['FrameRegistraErro'].document.writeln('<input type="text" name="url" value=""> ');
			window.frames['FrameRegistraErro'].document.writeln('<input type="Hidden" name="lno" value=""> ');
			window.frames['FrameRegistraErro'].document.writeln('<input type="Hidden" name="httporigem" value=""> ');
			window.frames['FrameRegistraErro'].document.writeln('</form>');
		}
		window.frames['FrameRegistraErro'].document.form1.msg.value = msg.replace(/\'/g, "\"");
		window.frames['FrameRegistraErro'].document.form1.url.value = url.replace(/\'/g, "\"");
		window.frames['FrameRegistraErro'].document.form1.lno.value = lno;
		window.frames['FrameRegistraErro'].document.form1.httporigem.value = document.referrer.replace(/\'/g, "\"");
		window.frames['FrameRegistraErro'].document.form1.submit();
		return true;
	}
	else
	{
		return false;
	}
}
window.onerror = report_error;
