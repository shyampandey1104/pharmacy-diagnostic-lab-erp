try:
    from frappe.model.document import Document
except ImportError:
    class Document:
        pass


class LabSample(Document):
    def validate(self):
        """Domain validation hook before saving Lab Sample."""
        pass
