import { ChangeDetectorRef, Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { VPSService } from "../../services/vps.service";
import { VPSCreateReq, VPSGetAllReq, VPSGetAllRes, VPSUpdateReq } from "../../models/vps.model";
import { LOCALSTORAGE } from "../../constants/text.constant";
import { LoginStorage } from "../../models/auth.model";
import { httpCodes, SupplierStatus, VPSStatus } from "../../constants/enum.constant";
import { SupplierService } from "../../services/supplier.service";
import { SupplierCreateReq, SupplierGetAllRes, SupplierUpdateReq } from "../../models/supplier.model";


@Component({
  selector: 'vw-vps',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './supplier.component.html',
  styleUrls: ['./supplier.component.scss']
})

export class SupplierComponent  {
  supplierStatus = SupplierStatus;
  auth: LoginStorage = { Email: '', Name: '', Token: '' };
  search = '';
  showModal = false;
  showDeleteConfirm = false;
  isEditing = false;
  deleteTargetId = '';
  deleteTargetName = '';
  loading: boolean = false;
  btndisable: string = '';

  // Toast notification
  toast: { message: string; type: 'success' | 'error' | 'info' } | null = null;
  private toastTimer: any;

  // Available providers and locations for the form
  providerOptions = ['Nhân Hòa', 'VNPT Cloud', 'Viettel IDC', 'FPT Telecom', 'VinaHost', 'PA Vietnam'];
  locationOptions = [
    { value: 'HN', label: 'Hà Nội' },
    { value: 'SG', label: 'TP.HCM' },
    { value: 'DN', label: 'Đà Nẵng' },
  ];

  // Form model
  formData: SupplierCreateReq = this.getEmptyVPS();

  suppliers: SupplierGetAllRes[] = [];

  get filtered() {
    return this.suppliers.filter(vps => !this.search || vps.Name.toLowerCase().includes(this.search.toLowerCase()));
  }

  constructor(
    private supplierService: SupplierService,
    private cdr: ChangeDetectorRef
  ) {}

  async ngOnInit(): Promise<void> {
    await this.BindData();
  }
  
  async BindData(): Promise<void>{
    const suppliers = await this.supplierService.GetAll();
    if(suppliers.Status == httpCodes.OK) this.suppliers = suppliers.Data;
    this.cdr.detectChanges();
  }

  getEmptyVPS(): SupplierCreateReq {
    return {
      Email: '',
      Logo: '',
      Phone: '',
      Name: '',
      Location : '',
      Status: 0,
    };
  }

  // Open add modal
  openAddModal() {
    this.isEditing = false;
    this.formData = this.getEmptyVPS();
    this.showModal = true;
  }

  // Open edit modal
  async openEditModal(supplier: SupplierGetAllRes) {
    this.isEditing = true;
    this.formData = {
      Email: supplier.Email,
      Logo: supplier.Logo,
      Phone: supplier.Phone,
      Name: supplier.Name,
      Location: supplier.Location,
      Status: supplier.Status
    };
    this.showModal = true;
  }

  // Close modal
  closeModal() {
    this.showModal = false;
  }

  // Save (add or edit)
  async save() {
    this.loading = true;
    if(this.formData.Status) this.formData.Status = 1;
    else this.formData.Status = 0;
    if (!this.formData.Email.trim() || !this.formData.Name.trim() || !this.formData.Phone.trim()
      || !this.formData.Location.trim() || !this.formData.Logo.trim()) {
      this.showToast('Vui lòng điền đầy đủ các trường bắt buộc!', 'error');
      return;
    }
    
    this.btndisable = 'vps-btn--disabled';
    if (this.isEditing) {
      const edit = await this.supplierService.Update(this.formData);
      if(edit.Status == httpCodes.OK){
        this.showToast(`Đã cập nhật gói VPS "${this.formData.Name}" thành công!`, 'success');
        this.closeModal();
        this.BindData();
      }
      else this.showToast(edit.Message, 'error');
    } else {
      const save = await this.supplierService.Create(this.formData);
      if(save.Status == httpCodes.OK){
        this.showToast(`Đã thêm gói VPS "${this.formData.Name}" thành công!`, 'success');
        this.closeModal();
        this.BindData();
      } 
      else this.showToast(save.Message, 'error');
    }
    this.loading = false;
    this.btndisable = '';
  }

  // Open delete confirmation
  openDeleteConfirm(supplier: SupplierGetAllRes) {
    this.deleteTargetId = supplier.Email;
    this.deleteTargetName = supplier.Name;
    this.showDeleteConfirm = true;
  }

  // Close delete confirmation
  closeDeleteConfirm() {
    this.showDeleteConfirm = false;
    this.deleteTargetId = '';
    this.deleteTargetName = '';
  }

  // Confirm delete
  async confirmDelete() {
    this.loading = true;
    this.btndisable = 'vps-btn--disabled';
    this.suppliers = this.suppliers.filter(p => p.Email !== this.deleteTargetId);
    const del = await this.supplierService.Remove({Email: this.deleteTargetId})
    if(del.Status == httpCodes.OK){
      this.showToast(`Đã xóa nhà cung cấp "${this.deleteTargetName}" thành công!`, 'success');
      this.closeDeleteConfirm();
      this.BindData();
    }
    this.loading = false;
    this.btndisable = '';
  }

  // Toast helper
  showToast(message: string, type: 'success' | 'error' | 'info') {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.toast = { message, type };
    this.toastTimer = setTimeout(() => {
      this.toast = null;
    }, 3000);
  }

  // Form validation
  get isFormValid(): boolean {
    return !!(
      this.formData.Email.trim() &&
      this.formData.Logo.trim() &&
      this.formData.Phone.trim() &&
      this.formData.Name.trim() &&
      this.formData.Location.trim()
    );
  }
}
